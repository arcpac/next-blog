import { prisma } from "@/lib/prisma";

async function generateFollowers() {
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 9000)); // dummy delay

  return [1, 2, 3];
}

const getFollowers = async () => {
  "use server";

  return generateFollowers();
};
export default getFollowers;
