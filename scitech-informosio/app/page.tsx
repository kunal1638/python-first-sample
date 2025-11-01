import ArticleCard from '@/components/ArticleCard';
import Newsletter from '@/components/Newsletter';
import { getFeaturedArticle, getLatestArticles } from '@/lib/articles';

export default function Home() {
  const featuredArticle = getFeaturedArticle();
  const latestArticles = getLatestArticles(5).slice(1); // Skip the featured article

  return (
    <div className="bg-gray-50">
      {/* Hero Section with Featured Article */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Exploring the Frontiers of Science & Technology
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Stay informed about the latest breakthroughs, discoveries, and innovations 
            shaping our future.
          </p>
        </div>

        <ArticleCard
          title={featuredArticle.title}
          excerpt={featuredArticle.excerpt}
          category={featuredArticle.category}
          date={featuredArticle.date}
          readTime={featuredArticle.readTime}
          slug={featuredArticle.slug}
          image={featuredArticle.image}
          featured={true}
        />
      </section>

      {/* Latest Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Latest Articles</h2>
          <a
            href="/articles"
            className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestArticles.map((article) => (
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

      {/* Categories Showcase */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Explore by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'AI & Machine Learning',
                slug: 'ai-ml',
                description: 'Artificial intelligence, neural networks, and machine learning breakthroughs',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                name: 'Space & Astronomy',
                slug: 'space',
                description: 'Cosmic discoveries, space exploration, and astronomical phenomena',
                color: 'from-purple-500 to-pink-500',
              },
              {
                name: 'Physics',
                slug: 'physics',
                description: 'Quantum mechanics, particle physics, and fundamental forces',
                color: 'from-orange-500 to-red-500',
              },
              {
                name: 'Biology',
                slug: 'biology',
                description: 'Genetics, molecular biology, and life sciences research',
                color: 'from-green-500 to-emerald-500',
              },
              {
                name: 'Technology News',
                slug: 'tech-news',
                description: 'Latest tech innovations, gadgets, and industry developments',
                color: 'from-indigo-500 to-blue-500',
              },
            ].map((category) => (
              <a
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group block p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} mb-4`} />
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-600">{category.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Newsletter />
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Articles Published</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">50K+</div>
              <div className="text-gray-600">Monthly Readers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">100+</div>
              <div className="text-gray-600">Expert Contributors</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">5</div>
              <div className="text-gray-600">Categories</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
