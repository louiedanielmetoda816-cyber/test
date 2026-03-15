import Link from 'next/link';

const GameCard = ({ title, image, slug }) => {
  return (
    <Link href={`/guides/${slug}`} className="group block overflow-hidden rounded-xl bg-gray-900 border border-gray-800 transition-all hover:border-blue-500">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image || '/images/placeholder.png'}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-4 left-4">
          <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">{title}</h3>
        </div>
      </div>
    </Link>
  );
};

export default GameCard;
