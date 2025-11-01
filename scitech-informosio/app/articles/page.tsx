import ArticleCard from '@/components/ArticleCard';
import { getLatestArticles } from '@/lib/articles';

export default function ArticlesPage() {
  const articles = getLatestArticles();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            All Articles
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Browse our complete collection of science and technology articles.
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <p className="text-gray-600">
            {articles.length} {articles.length === 1 ? 'article' : 'articles'} published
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
      </section>
    </div>
  );
}
