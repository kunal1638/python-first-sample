import Link from 'next/link';
import Image from 'next/image';

interface ArticleCardProps {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
  image: string;
  featured?: boolean;
}

export default function ArticleCard({
  title,
  excerpt,
  category,
  date,
  readTime,
  slug,
  image,
  featured = false,
}: ArticleCardProps) {
  if (featured) {
    return (
      <Link href={`/article/${slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl bg-gray-900 h-[500px]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover opacity-60 group-hover:opacity-50 transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full mb-4">
              {category}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
              {title}
            </h2>
            <p className="text-gray-300 text-lg mb-4 line-clamp-2">{excerpt}</p>
            <div className="flex items-center text-gray-400 text-sm">
              <span>{date}</span>
              <span className="mx-2">•</span>
              <span>{readTime}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/article/${slug}`} className="group block">
      <article className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
        <div className="relative h-48 bg-gray-200">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full mb-3">
            {category}
          </span>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="text-gray-600 mb-4 line-clamp-3">{excerpt}</p>
          <div className="flex items-center text-gray-500 text-sm">
            <span>{date}</span>
            <span className="mx-2">•</span>
            <span>{readTime}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
