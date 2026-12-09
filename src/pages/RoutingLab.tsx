import { createRootRoute, createRoute, createRouter, Link, notFound, Outlet, RouterProvider } from "@tanstack/react-router";

const orders = [
  { id: "101", buyer: "Ana", status: "aberto" },
  { id: "102", buyer: "Bruno", status: "pago" },
];

// Rotas e navegação. No Angular, router-outlet hospeda a rota filha.
const root = createRootRoute({ component: Outlet });
const list = createRoute({
  getParentRoute: () => root,
  path: "/",
  validateSearch: (raw): { status: "todos" | "pago" } => ({
    status: raw.status === "pago" ? "pago" : "todos",
  }),
  component: OrderList,
});

// O loader usa o segmento dinâmico também quando o usuário recarrega a URL.
// Angular oferece ActivatedRoute, resolvers e RouterLink para esse fluxo.
const order = createRoute({
  getParentRoute: () => root,
  path: "/pedidos/$pedidoId",
  loader: ({ params }) => {
    const record = orders.find(item => item.id === params.pedidoId);
    if (!record) throw notFound();
    return record;
  },
  notFoundComponent: () => <p>Pedido inexistente. <Link to="/" search={{ status: "todos" }}>Voltar aos pedidos</Link></p>,
  component: OrderDetail,
});

const router = createRouter({ routeTree: root.addChildren([list, order]), basepath: "/routing" });
declare module "@tanstack/react-router" {
  interface Register { router: typeof router }
}

function OrderList() {
  const { status } = list.useSearch();
  const visible = orders.filter(item => status === "todos" || item.status === status);
  return <section>
    <h3>Pedidos</h3>
    <nav className="lab-actions" aria-label="Filtrar pedidos">
      <Link to="/" search={{ status: "todos" }}>Todos os pedidos</Link>
      <Link to="/" search={{ status: "pago" }}>Somente pagos</Link>
    </nav>
    <p>Filtro aplicado <strong>{status}</strong> · {visible.length} pedido(s)</p>
    <ul>{visible.map(item => <li key={item.id}>
      <Link to="/pedidos/$pedidoId" params={{ pedidoId: item.id }}>Pedido {item.id}</Link> · {item.buyer} · {item.status}
    </li>)}</ul>
    <Link to="/pedidos/$pedidoId" params={{ pedidoId: "999" }}>Testar pedido inexistente</Link>
  </section>;
}

function OrderDetail() {
  const item = order.useLoaderData();
  return <section><h3>Pedido {item.id}</h3><p>Cliente {item.buyer} · situação {item.status}</p>
    <p>Recarregue esta página. O loader usa o ID da URL para reconstruir o detalhe. Use Voltar no navegador para recuperar o filtro anterior.</p>
    <Link to="/" search={{ status: "todos" }}>Ver todos os pedidos</Link>
  </section>;
}

export default function RoutingLab() {
  return <div className="panel"><h2>TanStack Router · pedidos</h2>
    <p>Filtre os pagos, abra o pedido 102 e acompanhe a barra de endereço. Experimente também editar o filtro para um valor inválido.</p>
    <RouterProvider router={router} />
  </div>;
}
