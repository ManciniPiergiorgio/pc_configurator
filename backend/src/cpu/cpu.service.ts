import { prisma } from "../prisma/client";

export const cpuService = {
  getByFamily: (familyId: number) => {
    return prisma.component.findMany({
      where: {
        familyId,
        category: {
          name: "CPU"
        }
      },
      include: {
        category: true
      }
    });
  }
};
