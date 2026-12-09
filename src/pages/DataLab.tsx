import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createTRPCClient, httpLink, localLink } from "@trpc/client";
import { procedures } from "../lib/stock-router";

// No servidor de estudo, cada queryFn faz um GET observável em Network.
// A publicação somente estática mantém o transporte em memória.
const staticDemo = import.meta.env.MODE === "static";
const inventory = [5, 12];
const client = createTRPCClient<typeof procedures>({
  links: [staticDemo
    ? localLink({ router: procedures, createContext: async () => ({ inventory }) })
    : httpLink({ url: "/trpc", fetch: (url, init) => fetch(url, { ...init, cache: "no-store" }) })],
});

// Dados remotos. Angular pode compor um service com HttpClient, RxJS ou TanStack Query.
export default function DataLab() {
  const cache = useQueryClient();
  const [id, setId] = useState(0);
  const [fail, setFail] = useState(false);
  const [reads, setReads] = useState(0);
  const key = ["estoque-didatico", id] as const;
  const stock = useQuery({
    queryKey: key,
    queryFn: async () => { setReads(n => n + 1); return client.stock.query(id); },
    staleTime: 30_000,
  });
  const receive = useMutation({
    mutationFn: () => client.receive.mutate({ id, fail }),
    onMutate: async () => {
      await cache.cancelQueries({ queryKey: key });
      const previous = cache.getQueryData<number>(key);
      if (previous !== undefined) cache.setQueryData(key, previous + 1);
      return { previous };
    },
    onError: (_error, _input, context) => cache.setQueryData(key, context?.previous),
    onSettled: () => cache.invalidateQueries({ queryKey: key }),
  });

  return <section className="panel"><h2>Consulta e recebimento de estoque</h2>
    <p>Consulte café, troque para chá e volte em até 30 segundos. Compare o saldo e o número de leituras. {staticDemo ? "Nesta edição estática a consulta é simulada em memória." : "Em Network → Fetch/XHR, filtre por stock. Consultar novamente sempre gera um GET. Voltar a um produto com saldo recente reutiliza o cache."}</p>
    <label>Produto<select value={id} disabled={receive.isPending} onChange={e => {setId(Number(e.target.value)); receive.reset();}}><option value={0}>Café</option><option value={1}>Chá</option></select></label>
    <p>Chave <code>{JSON.stringify(key)}</code> · leituras nesta visita <strong>{reads}</strong></p>
    <p aria-live="polite">Saldo <strong>{stock.data ?? "…"}</strong> · {stock.isError ? "falha ao consultar" : stock.isFetching ? "consultando" : "consulta concluída"}</p>
    <label><input type="checkbox" checked={fail} onChange={e => setFail(e.target.checked)} /> Simular recusa do recebimento</label>
    <div className="lab-actions"><button className="primary-button" disabled={stock.isPending || receive.isPending} onClick={() => receive.mutate()}>Receber uma unidade</button>
    <button className="secondary-button" disabled={receive.isPending} onClick={() => stock.refetch()}>Consultar novamente</button></div>
    <p role="status">{receive.isError ? "Operação recusada. Saldo restaurado." : receive.isPending ? "Confirmando recebimento…" : receive.isSuccess ? "Recebimento confirmado." : ""}</p>
  </section>;
}
