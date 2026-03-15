export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-8 border-l-4 border-blue-500 pl-6">About GamingGuide</h1>
        
        <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
          <p>
            Welcome to <span className="text-blue-500 font-semibold">GamingGuide</span>, your premier destination for high-quality game tutorials, 
            strategies, and industry updates. Our mission is simple: to help gamers of all skill levels improve their 
            gameplay and stay informed about the titles they love.
          </p>
          
          <p>
            Founded in 2026, we recognized a need for clear, concise, and up-to-date information in the rapidly 
            evolving gaming landscape. Whether you're a Minecraft builder looking for the next big project, 
            a Roblox player exploring new worlds, or a competitive MLBB player aiming for Mythical Glory, 
            we've got you covered.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Our Expertise</h2>
          <p>
            Our team consists of passionate gamers, veteran developers, and dedicated researchers who 
            spend countless hours testing strategies and verifying facts before they ever reach your screen. 
            We pride ourselves on accuracy and community-driven content.
          </p>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 mt-12">
            <h3 className="text-xl font-bold text-white mb-4 italic">"For Gamers, By Gamers."</h3>
            <p className="text-gray-400 text-sm">
              We believe that the best advice comes from those who actually play the game. That's why we 
              constantly engage with our community to ensure our guides address the real challenges you face.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
