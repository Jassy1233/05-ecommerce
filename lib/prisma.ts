
import "dotenv/config";

import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prismaClientSingleton = () => {

    const connectionString = process.env.DATABASE_URL;

    console.log("DATABASE_URL cargada:", !!connectionString);

    if (!connectionString) {
        throw new Error("DATABASE_URL no está definida");
    }

    const adapter = new PrismaPg({
        connectionString,
    });

    return new PrismaClient({ adapter });
};

type PrismaClientSingleTon = ReturnType<typeof prismaClientSingleton>;

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClientSingleTon | undefined;
};

const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}

export default prisma;
