import dbConnect from '../../lib/mongodb.js';
import Guide from '../../lib/models/Guide.js';

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  if (method === 'GET') {
    try {
      const categories = await Guide.distinct('category');
      res.status(200).json({ success: true, data: categories });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
}
