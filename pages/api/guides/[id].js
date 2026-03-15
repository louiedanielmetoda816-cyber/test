import dbConnect from '../../../lib/mongodb.js';
import Guide from '../../../lib/models/Guide.js';
import { jwtVerify } from 'jose';

export default async function handler(req, res) {
  const {
    query: { id },
    method,
  } = req;

  await dbConnect();

  // Authentication check for write methods
  if (['PUT', 'DELETE'].includes(method)) {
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
        const guide = await Guide.findById(id);
        if (!guide) {
          return res.status(404).json({ success: false });
        }
        res.status(200).json({ success: true, data: guide });
      } catch (error) {
        res.status(400).json({ success: false });
      }
      break;

    case 'PUT':
      try {
        const guide = await Guide.findByIdAndUpdate(id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!guide) {
          return res.status(404).json({ success: false });
        }
        res.status(200).json({ success: true, data: guide });
      } catch (error) {
        res.status(400).json({ success: false });
      }
      break;

    case 'DELETE':
      try {
        const deletedGuide = await Guide.deleteOne({ _id: id });
        if (!deletedGuide) {
          return res.status(404).json({ success: false });
        }
        res.status(200).json({ success: true, data: {} });
      } catch (error) {
        res.status(400).json({ success: false });
      }
      break;

    default:
      res.status(400).json({ success: false });
      break;
  }
}
