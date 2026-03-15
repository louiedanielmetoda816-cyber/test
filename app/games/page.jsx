import GameCard from "@/components/GameCard";

export default function GamesPage() {
  const games = [
    { title: "Minecraft", image: "/images/minecraft.png", slug: "minecraft" },
    { title: "Roblox", image: "/images/roblox.png", slug: "roblox" },
    { title: "Mobile Legends", image: "/images/mlbb.png", slug: "mlbb" },
    { title: "Fortnite", image: "/images/fortnite.png", slug: "fortnite" },
    { title: "Valorant", image: "/images/valorant.png", slug: "valorant" },
    { title: "Genshin Impact", image: "/images/genshin.png", slug: "genshin" },
  ];

  return (
    <div className="bg-black min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-8 border-l-4 border-blue-500 pl-6">Browse Games</h1>
        <p className="text-gray-400 text-lg mb-12 max-w-2xl">
          Discover comprehensive guides, tutorials, and latest news for the most popular games on the market today.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games.map((game) => (
            <GameCard key={game.slug} {...game} />
          ))}
        </div>

        <div className="mt-20 bg-gray-900/50 p-12 rounded-3xl border border-gray-800 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Don't see your game?</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            We're constantly adding new games and guides. Let us know what you'd like to see next!
          </p>
          <a href="/contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-full transition-colors">
            Request a Guide
          </a>
        </div>
      </div>
    </div>
  );
}
