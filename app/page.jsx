import GameCard from "@/components/GameCard";
import ArticleCard from "@/components/ArticleCard";
import SearchBar from "@/components/SearchBar";

async function getGuides() {
  // Use absolute URL for server-side fetching in Next.js
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${baseUrl}/api/guides`, { cache: 'no-store' });
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching guides:', error);
    return [];
  }
}

export default async function Home() {
  const guides = await getGuides();
  
  const featuredGames = [
    { title: "Minecraft", image: "/images/minecraft.png", slug: "minecraft" },
    { title: "Roblox", image: "/images/roblox.png", slug: "roblox" },
    { title: "MLBB", image: "/images/mlbb.png", slug: "mlbb" },
  ];

  // If we have no guides in DB, use some fallbacks for UI demonstration
  const displayGuides = guides.length > 0 ? guides : [
    {
      _id: "demo1",
      title: "How to Build an Automatic Iron Farm in Minecraft 1.21",
      createdAt: "2026-03-12T00:00:00.000Z",
      excerpt: "Step-by-step tutorial on building the most efficient iron farm for your survival world.",
      slug: "minecraft-iron-farm",
      image: "/images/minecraft.png"
    }
  ];

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Master Your Favorite <span className="text-blue-500 text-glow">Games</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Expert guides, tutorials, and strategies for the most popular games.
            </p>
            <div className="flex justify-center">
              <SearchBar />
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black -z-0" />
      </section>

      {/* Featured Games */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white border-l-4 border-blue-500 pl-4">Featured Games</h2>
          <a href="/games" className="text-blue-400 hover:text-blue-300 text-sm font-medium">View All</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGames.map((game) => (
            <GameCard key={game.slug} {...game} />
          ))}
        </div>
      </section>

      {/* Latest Guides */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-900/30 rounded-3xl mb-16 border border-gray-800/50">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white border-l-4 border-blue-500 pl-4">Latest Guides</h2>
        </div>
        <div className="space-y-6">
          {displayGuides.map((guide) => (
            <ArticleCard 
              key={guide._id} 
              title={guide.title}
              date={new Date(guide.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              excerpt={guide.excerpt}
              slug={guide.slug}
              image={guide.image}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
