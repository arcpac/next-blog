import { prisma } from "@/lib/prisma";

export async function getBooks() {
  await new Promise((resolve) => setTimeout(resolve, 3000)); // dummy delay

  return prisma.book.findMany({ orderBy: { createdAt: "desc" } });
}
