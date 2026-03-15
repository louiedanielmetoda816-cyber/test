import Link from 'next/link';

const ArticleCard = ({ title, date, excerpt, slug, image }) => {
  return (
    <Link href={`/guides/${slug}`} className="flex flex-col md:flex-row gap-6 p-4 rounded-xl bg-gray-900 border border-gray-800 transition-all hover:border-blue-500 group">
      <div className="w-full md:w-1/3 aspect-video overflow-hidden rounded-lg shrink-0">
        <img
          src={image || '/images/placeholder.png'}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-center flex-1">
        <span className="text-blue-500 text-xs font-semibold uppercase tracking-wider mb-2">
          {date || 'March 15, 2026'}
        </span>
        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-2 mb-4">
          {excerpt || 'Discover the best strategies and tips for your favorite game with our comprehensive guide.'}
        </p>
        <span className="text-blue-400 text-sm font-medium inline-flex items-center">
          Read More
          <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </Link>
  );
};

export default ArticleCard;
