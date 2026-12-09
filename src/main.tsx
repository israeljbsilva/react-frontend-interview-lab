import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

/**
 * Guia §49 — providers globais e composição da aplicação.
 * Angular equivalente: bootstrapApplication(AppComponent, { providers: [...] })
 * com Router, HttpClient e providers de estado configurados no bootstrap.
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

// Atalho de leitura para a aba Console do Chrome durante a aula de estoque.
if (import.meta.env.DEV) {
  Object.assign(window, {
    cacheEstoque: () => queryClient.getQueriesData<number>({ queryKey: ["estoque-didatico"] })
      .map(([chave, saldo]) => ({ chave: JSON.stringify(chave), saldo })),
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-right" />}
    </QueryClientProvider>
  </React.StrictMode>,
);
