import { initTRPC } from "@trpc/server";
import { z } from "zod";
const t = initTRPC.context().create({ allowOutsideOfServer: true });
const wait = () => new Promise(resolve => setTimeout(resolve, 320));
export const procedures = t.router({
    stock: t.procedure.input(z.number().int().min(0).max(1)).query(async ({ input, ctx }) => {
        await wait();
        return ctx.inventory[input];
    }),
    receive: t.procedure.input(z.object({ id: z.number().int().min(0).max(1), fail: z.boolean() })).mutation(async ({ input, ctx }) => {
        await wait();
        if (input.fail)
            throw new Error("Recebimento recusado");
        return ++ctx.inventory[input.id];
    }),
});
