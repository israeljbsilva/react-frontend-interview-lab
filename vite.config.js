import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { createHTTPHandler } from "@trpc/server/adapters/standalone";
import { procedures } from "./src/lib/stock-router";
const inventory = [5, 12];
const handler = createHTTPHandler({ router: procedures, createContext: async () => ({ inventory }) });
function mountStock(server) {
    server.middlewares.use("/trpc", (req, res) => {
        res.setHeader("Cache-Control", "no-store");
        handler(req, res);
    });
}
export default defineConfig({
    plugins: [react(), { name: "estoque-http", configureServer: mountStock, configurePreviewServer: mountStock }],
    test: {
        include: ["src/**/*.test.{ts,tsx}"],
        environment: "jsdom",
        globals: true,
        setupFiles: "./src/test-setup.ts",
    },
    server: {
        port: 5173,
        proxy: {
            "/api": { target: "http://127.0.0.1:8000", ws: true },
        },
    },
    build: {
        // Guia §44 — assets com hash podem ser cacheados de forma imutável.
        sourcemap: false,
        rollupOptions: {
            // Rollup/Vite também faz tree shaking e minificação automaticamente.
            output: {
                manualChunks: {
                    react: ["react", "react-dom", "react-router-dom"],
                    data: ["@tanstack/react-query", "zod"],
                    forms: ["react-hook-form", "@hookform/resolvers"],
                },
            },
        },
    },
});
