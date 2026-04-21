import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

export async function getProducts({ skip, take, sortBy, order, select }) {
  const products = await prisma.product.findMany({
    skip,
    take,
    orderBy: {
      [sortBy]: order
    },
    select
  });

  const total = await prisma.product.count();

  return {
    meta: {
      total,
      page: Math.floor(skip / take) + 1,
      limit: take,
      totalPages: Math.ceil(total / take)
    },
    data: products
  };
}

export async function getProductById(id) {
  return await prisma.product.findUnique({
    where: { id }
  });
}