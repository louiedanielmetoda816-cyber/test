import dbConnect from '../../../lib/mongodb.js';
import Guide from '../../../lib/models/Guide.js';
import { jwtVerify } from 'jose';

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  // Authentication check for POST
  if (method === 'POST') {
    const token = req.cookies.admin_token;
    if (!token) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret-for-dev-only');
      await jwtVerify(token, secret);
    } catch (error) {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }
  }

  switch (method) {
    case 'GET':
      try {
        const guides = await Guide.find({}).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: guides });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    case 'POST':
      try {
        const guide = await Guide.create(req.body);
        res.status(201).json({ success: true, data: guide });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    default:
      res.status(405).json({ success: false, message: 'Method Not Allowed' });
      break;
  }
}
