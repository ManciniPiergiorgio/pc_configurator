import { prisma } from "../../prisma/client";

export const pcfamilyService = {
  getAll: () => {
    return prisma.pCFamily.findMany();
  },

  getById: (id: number) => {
    return prisma.pCFamily.findUnique({
      where: { id }
    });
  },

  create: (name: string) => {
    return prisma.pCFamily.create({
      data: { name }
    });
  },

  remove: (id: number) => {
    return prisma.pCFamily.delete({
      where: { id }
    });
  }
};
