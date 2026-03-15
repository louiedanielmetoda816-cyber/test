import dbConnect from '../../lib/mongodb.js';
import Guide from '../../lib/models/Guide.js';

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  // Basic admin stats or operations
  if (method === 'GET') {
    try {
      const guideCount = await Guide.countDocuments();
      const latestGuides = await Guide.find({}).sort({ createdAt: -1 }).limit(5);
      
      res.status(200).json({ 
        success: true, 
        stats: {
          totalGuides: guideCount,
        },
        latestGuides
      });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
}
