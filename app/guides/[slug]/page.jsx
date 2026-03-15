async function getGuide(slug) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${baseUrl}/api/guides`, { cache: 'no-store' });
    const data = await res.json();
    if (data.success) {
      return data.data.find(g => g.slug === slug);
    }
    return null;
  } catch (error) {
    console.error('Error fetching guide:', error);
    return null;
  }
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = await getGuide(slug);

  if (!guide) {
    return (
      <div className="bg-black min-h-screen py-20 flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-bold mb-4">Guide Not Found</h1>
        <p className="text-gray-400">The guide you are looking for does not exist or has been moved.</p>
        <a href="/" className="mt-8 text-blue-500 hover:underline">Return to Home</a>
      </div>
    );
  }

  const formattedDate = new Date(guide.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="bg-black min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-blue-500 text-sm font-bold uppercase tracking-wider mb-2 inline-block">
            {guide.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            {guide.title}
          </h1>
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <span className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs">
                {guide.author ? guide.author.charAt(0) : 'A'}
              </div>
              By {guide.author || 'Admin'}
            </span>
            <span>•</span>
            <span>{formattedDate}</span>
          </div>
        </div>

        <div className="aspect-video w-full rounded-2xl overflow-hidden mb-12 border border-gray-800 shadow-2xl">
          <img
            src={guide.image}
            alt={guide.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div 
          className="prose prose-invert prose-blue max-w-none text-gray-300"
          dangerouslySetInnerHTML={{ __html: guide.content }}
        />
        
        <div className="mt-20 pt-10 border-t border-gray-800">
          <h3 className="text-xl font-bold text-white mb-6">Related Guides</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Related guides logic could go here */}
          </div>
        </div>
      </div>
    </div>
  );
}
