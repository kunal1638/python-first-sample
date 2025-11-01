export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About SciTech
          </h1>
          <p className="text-xl text-blue-100">
            Your trusted source for science and technology news
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            SciTech by Informosio is dedicated to making cutting-edge science and technology 
            accessible to everyone. We believe that understanding the latest scientific 
            breakthroughs and technological innovations is essential for navigating our 
            rapidly changing world.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">What We Cover</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI & Machine Learning</h3>
              <p className="text-gray-600">
                From neural networks to natural language processing, we explore the AI 
                revolution transforming every industry.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Space & Astronomy</h3>
              <p className="text-gray-600">
                Journey through the cosmos with coverage of space missions, exoplanet 
                discoveries, and astronomical phenomena.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Physics</h3>
              <p className="text-gray-600">
                Dive into quantum mechanics, particle physics, and the fundamental forces 
                that govern our universe.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Biology</h3>
              <p className="text-gray-600">
                Explore genetics, molecular biology, and life sciences research that's 
                revolutionizing medicine and healthcare.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Approach</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We work with expert scientists, researchers, and technology journalists to bring 
            you accurate, well-researched content. Every article is carefully crafted to be 
            both informative and accessible, whether you're a science enthusiast or a 
            professional in the field.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Join Our Community</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Subscribe to our newsletter to receive weekly updates on the latest scientific 
            discoveries and technological innovations. Follow us on social media to join 
            discussions with fellow science enthusiasts from around the world.
          </p>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center mt-12">
            <h3 className="text-2xl font-bold text-white mb-4">
              Have a story idea or feedback?
            </h3>
            <p className="text-blue-100 mb-6">
              We'd love to hear from you. Get in touch with our editorial team.
            </p>
            <a
              href="mailto:contact@informosio.com"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
