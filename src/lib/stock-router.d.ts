export declare const procedures: import("@trpc/server").TRPCBuiltRouter<{
    ctx: {
        inventory: number[];
    };
    meta: object;
    errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    transformer: false;
}, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
    stock: import("@trpc/server").TRPCQueryProcedure<{
        input: number;
        output: number;
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    receive: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            id?: number;
            fail?: boolean;
        };
        output: number;
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
}>>;
