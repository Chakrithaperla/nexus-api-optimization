import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      { name: "Apple", price: 100, category: "Fruits" },
      { name: "Banana", price: 50, category: "Fruits" },
      { name: "Milk", price: 60, category: "Dairy" }
    ]
  });

  console.log("✅ Seeding done");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });