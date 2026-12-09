import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(3, "Use pelo menos 3 caracteres"),
  description: z.string().min(10, "Descreva o comportamento do agente"),
  risk: z.enum(["low", "medium", "high"]),
});

type AgentFormData = z.infer<typeof schema>;

/**
 * Guia §45 — formulário controlado por React Hook Form e validado por Zod.
 * Angular equivalente: Reactive Forms com FormGroup, FormControl e Validators.
 * A validação no browser melhora UX; o backend continua sendo a autoridade.
 */
/*
 * Angular equivalente:
 *
 * form = this.fb.nonNullable.group({
 *   name: ['', [Validators.minLength(3)]],
 *   description: ['', [Validators.required]],
 *   risk: ['medium'],
 * });
 * // template: <form [formGroup]="form" (ngSubmit)="save()">
 * // <input formControlName="name"> <button [disabled]="form.invalid">
 */
export function AgentForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AgentFormData>({
    resolver: zodResolver(schema),
    defaultValues: { risk: "medium" },
  });

  const [saved, setSaved] = useState("");
  const onSubmit = async (data: AgentFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    setSaved(data.name);
  };

  return (
    <form className="form-card" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3>Formulário tipado</h3>
      <label>Nome do agente<input {...register("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "error-name" : undefined} /></label>
      {errors.name && <span id="error-name" className="error-text">{errors.name.message}</span>}
      <label>Descrição<textarea {...register("description")} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "error-description" : undefined} /></label>
      {errors.description && <span id="error-description" className="error-text">{errors.description.message}</span>}
      <label>Nível de risco<select {...register("risk")}><option value="low">Baixo</option><option value="medium">Médio</option><option value="high">Alto</option></select></label>
      <button className="primary-button" disabled={isSubmitting}>{isSubmitting ? "Salvando…" : "Salvar rascunho"}</button>
      <output aria-live="polite">{saved && "Rascunho salvo: " + saved}</output>
    </form>
  );
}
