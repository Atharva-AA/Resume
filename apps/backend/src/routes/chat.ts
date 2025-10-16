import { Router } from 'express';
import { ChatOpenAI } from '@langchain/openai';

export const chatRouter = Router();

chatRouter.post('/', async (req, res) => {
  const { message, context } = req.body || {};
  if (!message) return res.status(400).json({ error: 'message required' });
  const model = new ChatOpenAI({ apiKey: process.env.OPENAI_API_KEY, model: 'gpt-4o-mini' });
  const prompt = `You are a personal financial coaching assistant specializing in irregular incomes. Be concise, actionable, and empathetic.\n\nUser: ${message}\nContext: ${JSON.stringify(context || {}, null, 2)}`;
  const resp = await model.invoke(prompt);
  res.json({ reply: typeof resp === 'string' ? resp : (resp as any).content || '' });
});
