import { prisma } from "../utils/prisma.js";

export const testConnection = async (): Promise<void> => {
  await prisma.$queryRaw`SELECT 1`;
};
