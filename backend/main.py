"""
Backend didático para os exemplos do guia.

Guia §25/§41/§42: FastAPI expõe REST e streaming. Os dados são mockados, mas
as decisões demonstradas são reais: schemas, estados, idempotência, eventos,
timeouts conceituais e aprovação de uma operação com efeito colateral.

Em uma aplicação de produção, a memória seria substituída por PostgreSQL,
Redis/Kafka e uma tabela outbox; não usamos memória como fonte de verdade aqui
porque o objetivo é tornar o laboratório fácil de executar.
"""

import asyncio
import json
import uuid
from datetime import datetime, timezone
from typing import Literal

from fastapi import FastAPI, Header, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

app = FastAPI(title="Frontend Interview Lab API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

AGENTS = [
    {"id": "risk-agent", "name": "Risk Decision Agent", "description": "Analisa evidências de crédito e AML.", "status": "published", "tools": ["get_customer_profile", "check_documents", "request_human_approval"], "updatedAt": "2026-12-01T10:00:00Z"},
    {"id": "support-agent", "name": "Support Triage Agent", "description": "Classifica solicitações e encaminha casos.", "status": "draft", "tools": ["search_knowledge_base", "create_ticket"], "updatedAt": "2026-12-01T11:30:00Z"},
]
TOOLS = [
    {"name": "get_customer_profile", "description": "Consulta dados do cliente", "risk": "read"},
    {"name": "check_documents", "description": "Verifica documentos enviados", "risk": "read"},
    {"name": "request_human_approval", "description": "Solicita aprovação humana", "risk": "write"},
    {"name": "create_ticket", "description": "Cria ticket no sistema", "risk": "write"},
]
EXECUTIONS: dict[str, dict] = {}
APPROVALS: set[str] = set()


def now() -> str:
    return datetime.now(timezone.utc).isoformat()


def event(event_type: str, message: str, data: dict | None = None) -> dict:
    return {"id": str(uuid.uuid4()), "type": event_type, "message": message, "createdAt": now(), "data": data}


class ExecutionRequest(BaseModel):
    agentId: str = Field(min_length=1)


def initial_execution(agent_id: str) -> dict:
    execution_id = f"exec-{uuid.uuid4().hex[:8]}"
    return {
        "id": execution_id,
        "agentId": agent_id,
        "status": "running",
        "progress": 0,
        "tokens": 0,
        "evidence": ["Cliente possui histórico de relacionamento há 4 anos"],
        "events": [event("started", "Execução iniciada")],
    }


@app.get("/api/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/agents")
async def list_agents() -> list[dict]:
    return AGENTS


@app.get("/api/agents/{agent_id}")
async def get_agent(agent_id: str) -> dict:
    for agent in AGENTS:
        if agent["id"] == agent_id:
            return agent
    raise HTTPException(status_code=404, detail="Agent not found")


@app.get("/api/tools")
async def list_tools() -> list[dict]:
    return TOOLS


@app.post("/api/executions")
async def create_execution(payload: ExecutionRequest) -> dict:
    await get_agent(payload.agentId)
    execution = initial_execution(payload.agentId)
    EXECUTIONS[execution["id"]] = execution
    return execution


@app.get("/api/executions/{execution_id}")
async def get_execution(execution_id: str) -> dict:
    if execution_id not in EXECUTIONS:
        raise HTTPException(status_code=404, detail="Execution not found")
    return EXECUTIONS[execution_id]


@app.post("/api/executions/{execution_id}/approve")
async def approve_execution(execution_id: str, idempotency_key: str | None = Header(default=None, alias="Idempotency-Key")) -> dict:
    """Guia §41.3: efeito de escrita protegido por idempotency key e estado."""
    execution = await get_execution(execution_id)
    if execution_id in APPROVALS or execution["status"] == "completed":
        return execution
    if execution["status"] != "waiting_approval":
        raise HTTPException(status_code=409, detail="Execution is not waiting for approval")
    if not idempotency_key:
        raise HTTPException(status_code=400, detail="Idempotency-Key is required")
    APPROVALS.add(execution_id)
    execution["status"] = "completed"
    execution["progress"] = 100
    execution["decision"] = "Aprovado após revisão humana"
    execution["events"].append(event("completed", "Decisão aprovada pelo revisor"))
    return execution


@app.get("/api/executions/{execution_id}/stream")
async def stream_execution(execution_id: str):
    """Guia §41/§42: stream de eventos com formato SSE sobre HTTP."""
    execution = await get_execution(execution_id)

    async def generator():
        steps = [
            (20, "Consultando perfil do cliente", "tool_call"),
            (45, "Tool result: perfil encontrado", "tool_result"),
            (70, "Solicitando revisão humana", "approval_required"),
        ]
        for progress, message, kind in steps:
            await asyncio.sleep(0.7)
            execution["progress"] = progress
            execution["tokens"] += 120
            execution["status"] = "waiting_approval" if kind == "approval_required" else "running"
            current = event(kind, message)
            execution["events"].append(current)
            payload = {"eventId": current["id"], "type": kind, "message": message, "progress": progress, "tokens": execution["tokens"]}
            yield f"data: {json.dumps(payload)}\n\n"

    return StreamingResponse(generator(), media_type="text/event-stream", headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})


@app.websocket("/api/revisao/ws")
async def review_channel(socket: WebSocket):
    """Laboratório de streaming. Uma resposta volta pelo mesmo canal de revisão."""
    await socket.accept()
    try:
        while True:
            message = await socket.receive_text()
            await socket.send_text(f"Revisor recebeu: {message}")
    except WebSocketDisconnect:
        return
