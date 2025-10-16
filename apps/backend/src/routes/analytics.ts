import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/requireAuth';
import { getPrisma } from '../utils/prisma';

export const analyticsRouter = Router();
const prisma = getPrisma();

analyticsRouter.use(requireAuth);

analyticsRouter.get('/summary', async (req: AuthenticatedRequest, res) => {
  const userId = req.auth?.userId || '';
  // naive aggregates for demo
  const txns = await prisma.transaction.findMany({ where: { userId } });
  const expenses = txns.filter((t) => t.type === 'expense');
  const incomes = txns.filter((t) => t.type === 'income');
  const sum = (arr: any[]) => arr.reduce((a, b) => a + Number(b.amount), 0);
  const expenseTotal = sum(expenses);
  const incomeTotal = sum(incomes);
  res.json({ incomeTotal, expenseTotal });
});
