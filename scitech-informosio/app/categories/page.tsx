import Link from 'next/link';

export default function CategoriesPage() {
  const categories = [
    {
      name: 'AI & Machine Learning',
      slug: 'ai-ml',
      description: 'Explore the latest in artificial intelligence, neural networks, and machine learning breakthroughs. From deep learning to natural language processing, discover how AI is transforming every industry.',
      color: 'from-blue-500 to-cyan-500',
      articleCount: 2,
    },
    {
      name: 'Space & Astronomy',
      slug: 'space',
      description: 'Journey through the cosmos with coverage of space missions, exoplanet discoveries, and astronomical phenomena. Stay updated on the latest from NASA, ESA, and private space companies.',
      color: 'from-purple-500 to-pink-500',
      articleCount: 1,
    },
    {
      name: 'Physics',
      slug: 'physics',
      description: 'Dive into quantum mechanics, particle physics, and the fundamental forces that govern our universe. Learn about breakthroughs in energy, materials science, and theoretical physics.',
      color: 'from-orange-500 to-red-500',
      articleCount: 1,
    },
    {
      name: 'Biology',
      slug: 'biology',
      description: 'Explore genetics, molecular biology, and life sciences research that\'s revolutionizing medicine and healthcare. From CRISPR to synthetic biology, discover the future of life sciences.',
      color: 'from-green-500 to-emerald-500',
      articleCount: 1,
    },
    {
      name: 'Technology News',
      slug: 'tech-news',
      description: 'Stay updated with the latest tech innovations, gadgets, and industry developments. From consumer electronics to enterprise software, we cover the technologies shaping our digital future.',
      color: 'from-indigo-500 to-blue-500',
      articleCount: 1,
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Browse by Category
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Explore our curated collection of science and technology topics.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group block"
            >
              <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className={`h-32 bg-gradient-to-r ${category.color}`} />
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h2>
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-semibold rounded-full">
                      {category.articleCount} {category.articleCount === 1 ? 'article' : 'articles'}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                    Explore articles
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Use our search feature to find specific topics, keywords, or articles across all categories.
          </p>
          <Link
            href="/search"
            className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-colors"
          >
            Search Articles
          </Link>
        </div>
      </section>
    </div>
  );
}
