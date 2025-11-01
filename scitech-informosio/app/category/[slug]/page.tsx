import { notFound } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import { getArticlesByCategory } from '@/lib/articles';

const categories = {
  'ai-ml': {
    name: 'AI & Machine Learning',
    description: 'Explore the latest in artificial intelligence, neural networks, and machine learning breakthroughs.',
    color: 'from-blue-500 to-cyan-500',
  },
  'space': {
    name: 'Space & Astronomy',
    description: 'Discover cosmic phenomena, space exploration missions, and astronomical discoveries.',
    color: 'from-purple-500 to-pink-500',
  },
  'physics': {
    name: 'Physics',
    description: 'Dive into quantum mechanics, particle physics, and the fundamental forces of nature.',
    color: 'from-orange-500 to-red-500',
  },
  'biology': {
    name: 'Biology',
    description: 'Learn about genetics, molecular biology, and cutting-edge life sciences research.',
    color: 'from-green-500 to-emerald-500',
  },
  'tech-news': {
    name: 'Technology News',
    description: 'Stay updated with the latest tech innovations, gadgets, and industry developments.',
    color: 'from-indigo-500 to-blue-500',
  },
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories[params.slug as keyof typeof categories];

  if (!category) {
    notFound();
  }

  const articles = getArticlesByCategory(params.slug);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Category Header */}
      <div className={`bg-gradient-to-r ${category.color} py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {category.name}
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            {category.description}
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {articles.length > 0 ? (
          <>
            <div className="mb-8">
              <p className="text-gray-600">
                {articles.length} {articles.length === 1 ? 'article' : 'articles'} found
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  category={article.category}
                  date={article.date}
                  readTime={article.readTime}
                  slug={article.slug}
                  image={article.image}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No articles found in this category yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}
