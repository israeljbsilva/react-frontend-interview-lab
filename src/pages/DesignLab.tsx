import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import "./ui-utilities.css";

// Design system. Radix controla foco e Escape; Tailwind compõe os estilos do botão.
// Angular CDK Dialog fornece o comportamento de diálogo; um componente próprio encapsula a aparência.
function ReviewButton({ children, ...props }: React.ComponentProps<"button">) {
  return <button {...props} className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white">{children}</button>;
}

export default function DesignLab() {
  const [open, setOpen] = useState(false);
  return <section className="panel"><h2>Diálogo de revisão</h2>
    <p>Abra com Enter, percorra os controles com Tab e feche com Escape. Observe para onde o foco volta.</p>
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild><ReviewButton>Revisar pedido</ReviewButton></Dialog.Trigger>
      <Dialog.Portal><Dialog.Overlay className="study-overlay" />
        <Dialog.Content className="study-dialog"><Dialog.Title>Revisão do pedido</Dialog.Title>
          <Dialog.Description>Confira se o endereço deve ser revisado antes da entrega.</Dialog.Description>
          <label>Observação<input placeholder="Complemento do endereço" /></label>
          <Dialog.Close asChild><ReviewButton>Concluir revisão</ReviewButton></Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  </section>;
}
