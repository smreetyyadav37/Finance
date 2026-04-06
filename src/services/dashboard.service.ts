import prisma from '../config/db';

export const getDashboardSummary = async () => {
  // 1. Get totals using database aggregations (Fast & Memory Efficient)
  const totals = await prisma.transaction.groupBy({
    by: ['type'],
    where: { isDeleted: false },
    _sum: {
      amount: true,
    },
  });

  let totalIncome = 0;
  let totalExpense = 0;

  totals.forEach((t) => {
    if (t.type === 'INCOME') totalIncome = Number(t._sum.amount) || 0;
    if (t.type === 'EXPENSE') totalExpense = Number(t._sum.amount) || 0;
  });

  const netBalance = totalIncome - totalExpense;

  // 2. Get category-wise breakdown for expenses
  const categoryExpenses = await prisma.transaction.groupBy({
    by: ['category'],
    where: { 
      isDeleted: false,
      type: 'EXPENSE'
    },
    _sum: {
      amount: true,
    },
    orderBy: {
      _sum: {
        amount: 'desc'
      }
    }
  });

  const formattedCategories = categoryExpenses.map(c => ({
    category: c.category,
    total: Number(c._sum.amount) || 0
  }));

  // 3. Get recent activity (Top 5 latest transactions)
  const recentActivity = await prisma.transaction.findMany({
    where: { isDeleted: false },
    orderBy: { date: 'desc' },
    take: 5,
    select: {
      id: true,
      amount: true,
      type: true,
      category: true,
      date: true,
    }
  });

  return {
    overview: {
      totalIncome,
      totalExpense,
      netBalance,
    },
    expenseByCategory: formattedCategories,
    recentActivity,
  };
};