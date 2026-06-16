import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";

const prisma = new PrismaClient();

const PASSWORD = "$2b$12$zFOF.MZOrc3tYbteD31.xuS4hXy7PT9bUXoQSqnlL7kPYdJHAcWf6";

async function main() {
  const alice = await prisma.user.upsert({
    where: { email: "alice@example.com" },
    update: {},
    create: {
      username: "alice_santos",
      email: "alice@example.com",
      password: PASSWORD,
      first_name: "Alice",
      last_name: "Santos",
      address: "123 Main St, Manila",
      posts: {
        create: [
          {
            title: "Getting Started with Next.js",
            content: `
            What is Lorem Ipsum?
Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software including versions of Lorem Ipsum.

Why do we use it?
It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).


Where does it come from?
Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.

The standard chunk of Lorem Ipsum used since 1966 is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by En
            
            `,
            comments: {
              create: [
                { content: "Great intro, really helpful!" },
                { content: "Looking forward to more posts like this." },
              ],
            },
          },
          {
            title: "Why I Love TypeScript",
            content:
              "TypeScript adds static typing to JavaScript, catching bugs at compile time rather than runtime...",
            comments: {
              create: [{ content: "TypeScript changed the way I code." }],
            },
          },
        ],
      },
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: "bob@example.com" },
    update: {},
    create: {
      username: "bob_reyes",
      email: "bob@example.com",
      password: PASSWORD,
      first_name: "Bob",
      last_name: "Reyes",
      address: "456 Rizal Ave, Cebu",
      posts: {
        create: [
          {
            title: "Understanding Prisma ORM",
            content:
              "Prisma is a next-generation ORM that makes database access easy with type safety...",
            comments: {
              create: [{ content: "Prisma is amazing for rapid development." }],
            },
          },
        ],
      },
    },
  });

  const books = await Promise.all([
    prisma.book.upsert({
      where: { id: "book-001" },
      update: {},
      create: {
        id: "book-001",
        title: "Clean Code",
        author: "Robert C. Martin",
        description: "A handbook of agile software craftsmanship covering naming, functions, and refactoring.",
        price: 9.99,
      },
    }),
    prisma.book.upsert({
      where: { id: "book-002" },
      update: {},
      create: {
        id: "book-002",
        title: "The Pragmatic Programmer",
        author: "David Thomas & Andrew Hunt",
        description: "From journeyman to master — timeless lessons for modern software development.",
        price: 12.99,
      },
    }),
    prisma.book.upsert({
      where: { id: "book-003" },
      update: {},
      create: {
        id: "book-003",
        title: "You Don't Know JS",
        author: "Kyle Simpson",
        description: "A deep dive into the core mechanisms of JavaScript.",
        price: 7.99,
      },
    }),
    prisma.book.upsert({
      where: { id: "book-004" },
      update: {},
      create: {
        id: "book-004",
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        description: "The big ideas behind reliable, scalable, and maintainable systems.",
        price: 14.99,
      },
    }),
    prisma.book.upsert({
      where: { id: "book-005" },
      update: {},
      create: {
        id: "book-005",
        title: "Structure and Interpretation of Computer Programs",
        author: "Abelson & Sussman",
        description: "The legendary MIT intro to computer science using Scheme.",
        price: 6.99,
      },
    }),
    prisma.book.upsert({
      where: { id: "book-006" },
      update: {},
      create: {
        id: "book-006",
        title: "Refactoring",
        author: "Martin Fowler",
        description: "Improving the design of existing code with disciplined techniques.",
        price: 11.99,
      },
    }),
  ]);

  console.log("Seeded:", { alice: alice.id, bob: bob.id, books: books.length });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
