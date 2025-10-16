import { Router } from 'express';

// Stub routes for Plaid/RazorpayX integrations
export const plaidRouter = Router();

plaidRouter.post('/link-token', async (_req, res) => {
  // TODO: integrate Plaid SDK to create link token
  res.json({ link_token: 'stub-token' });
});

plaidRouter.post('/exchange', async (_req, res) => {
  // TODO: exchange public token for access token
  res.json({ access_token: 'stub-access' });
});
