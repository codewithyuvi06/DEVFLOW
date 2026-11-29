
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { app } from '../src/app';
import { connectDatabase } from '../src/config/database';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  try {
    await connectDatabase();
    return app(req, res);
  } catch (error) {
    console.error('DEVFLOW API error:', error);

    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
}
