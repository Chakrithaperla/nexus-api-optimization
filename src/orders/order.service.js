import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient({
  log: ['query'], // keep this for proof
});

// ✅ FIXED: Single query using include (NO N+1)
export async function getOrders() {
  return await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: true
    }
  });
}

// ✅ FIXED: No extra query
export async function getOrderById(id) {
  return await prisma.order.findUnique({
    where: { id },
    include: {
      user: true
    }
  });
}