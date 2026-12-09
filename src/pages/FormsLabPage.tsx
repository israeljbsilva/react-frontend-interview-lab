import { AgentForm } from "../components/AgentForm";

// O mesmo formulário atende a aula contextual e o laboratório independente.
export function FormsLabPage() {
  return <section><h2>Validação do rascunho</h2><p>Envie vazio, corrija o nome e a descrição e compare as mensagens após cada envio.</p><AgentForm /></section>;
}
