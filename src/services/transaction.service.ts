import prisma from '../config/db';

export const createTransaction = async (data: any, userId: string) => {
  return prisma.transaction.create({
    data: {
      ...data,
      createdById: userId,
    },
  });
};

export const getTransactions = async (filters: any) => {
  const { page = 1, limit = 10, type, category, startDate, endDate, search } = filters;
  
  const skip = (Number(page) - 1) * Number(limit);
  const take = Number(limit);

  const whereClause: any = { isDeleted: false }; 
  
  if (type) whereClause.type = type;
  if (category) whereClause.category = category;
  if (startDate && endDate) {
    whereClause.date = {
      gte: new Date(startDate as string),
      lte: new Date(endDate as string),
    };
  }

  if (search) {
    whereClause.OR = [
      { notes: { contains: search as string, mode: 'insensitive' } },
      { category: { contains: search as string, mode: 'insensitive' } }
    ];
  }

  const [transactions, total] = await Promise.all([
    prisma.transaction.findMany({
      where: whereClause,
      skip,
      take,
      orderBy: { date: 'desc' },
      include: { createdBy: { select: { name: true, email: true } } } // Join user data safely
    }),
    prisma.transaction.count({ where: whereClause }),
  ]);

  return {
    data: transactions,
    meta: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
    },
  };
};

export const updateTransaction = async (id: string, data: any) => {
  const existing = await prisma.transaction.findFirst({ where: { id, isDeleted: false } });
  if (!existing) throw new Error('Transaction not found');

  return prisma.transaction.update({
    where: { id },
    data,
  });
};

export const deleteTransaction = async (id: string) => {
  const existing = await prisma.transaction.findFirst({ where: { id, isDeleted: false } });
  if (!existing) throw new Error('Transaction not found');

  return prisma.transaction.update({
    where: { id },
    data: { isDeleted: true },
  });
};