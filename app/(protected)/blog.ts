import { prisma } from "@/lib/prisma";

async function generatePosts() {
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 3000)); // dummy delay
  const posts = await prisma.post.findMany({
    include: { author: true, comments: true },
    orderBy: { createdAt: "desc" },
  });

  return posts;
}

const getPosts = async () => {
  "use server";

  return generatePosts();
};
export default getPosts;
