// Sample article data - In production, this would come from a CMS or database

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  categorySlug: string;
  date: string;
  readTime: string;
  slug: string;
  image: string;
  author: string;
  authorBio: string;
}

export const articles: Article[] = [
  {
    id: '1',
    title: 'The Future of Quantum Computing: Breaking the Classical Barrier',
    excerpt: 'Quantum computers are poised to revolutionize computing by solving problems that are impossible for classical computers. Discover the latest breakthroughs in quantum supremacy.',
    content: `Quantum computing represents one of the most exciting frontiers in modern technology. Unlike classical computers that use bits (0s and 1s), quantum computers use quantum bits or qubits, which can exist in multiple states simultaneously thanks to superposition.

Recent breakthroughs have demonstrated quantum supremacy, where quantum computers solve problems that would take classical computers thousands of years. Companies like IBM, Google, and startups are racing to build practical quantum computers.

The implications are enormous: from drug discovery and materials science to cryptography and artificial intelligence, quantum computing could transform entire industries. However, significant challenges remain, including error correction and maintaining quantum coherence.`,
    category: 'AI & Machine Learning',
    categorySlug: 'ai-ml',
    date: 'Oct 28, 2025',
    readTime: '8 min read',
    slug: 'future-quantum-computing',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=600&fit=crop',
    author: 'Dr. Sarah Chen',
    authorBio: 'Quantum physicist and technology researcher specializing in quantum computing applications.',
  },
  {
    id: '2',
    title: 'James Webb Telescope Discovers Earth-Like Exoplanet in Habitable Zone',
    excerpt: 'NASA\'s James Webb Space Telescope has identified a potentially habitable exoplanet with atmospheric conditions similar to early Earth.',
    content: `In a groundbreaking discovery, the James Webb Space Telescope has detected an exoplanet located in the habitable zone of its star system, approximately 120 light-years from Earth. The planet, designated JWST-1b, shows promising signs of atmospheric water vapor and temperatures that could support liquid water on its surface.

This discovery marks a significant milestone in the search for extraterrestrial life. The planet's atmosphere contains molecules that suggest geological activity and possibly even biological processes. Scientists are now planning follow-up observations to study the planet's atmospheric composition in greater detail.

The implications of this discovery extend beyond the search for life. Understanding how planets form and evolve in habitable zones helps us better understand our own planet's history and future.`,
    category: 'Space & Astronomy',
    categorySlug: 'space',
    date: 'Oct 27, 2025',
    readTime: '6 min read',
    slug: 'james-webb-earth-like-exoplanet',
    image: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1200&h=600&fit=crop',
    author: 'Dr. Michael Rodriguez',
    authorBio: 'Astrophysicist and exoplanet researcher at NASA\'s Jet Propulsion Laboratory.',
  },
  {
    id: '3',
    title: 'CRISPR Gene Editing Shows Promise in Treating Genetic Diseases',
    excerpt: 'New clinical trials demonstrate that CRISPR technology can successfully correct genetic mutations responsible for inherited diseases.',
    content: `CRISPR-Cas9 gene editing technology has achieved remarkable success in recent clinical trials, offering hope for patients with previously untreatable genetic diseases. The technology works by precisely cutting DNA at specific locations, allowing scientists to remove, add, or replace genetic material.

Recent trials have shown promising results in treating sickle cell disease, beta-thalassemia, and certain forms of inherited blindness. Patients who received CRISPR treatments have shown significant improvements, with some experiencing complete remission of symptoms.

However, the technology also raises important ethical questions about genetic modification and its long-term effects. Regulatory bodies worldwide are working to establish guidelines for the safe and ethical use of gene editing technologies.`,
    category: 'Biology',
    categorySlug: 'biology',
    date: 'Oct 26, 2025',
    readTime: '7 min read',
    slug: 'crispr-gene-editing-genetic-diseases',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1200&h=600&fit=crop',
    author: 'Dr. Emily Watson',
    authorBio: 'Molecular biologist specializing in gene therapy and CRISPR applications.',
  },
  {
    id: '4',
    title: 'Breakthrough in Nuclear Fusion: Clean Energy Milestone Achieved',
    excerpt: 'Scientists achieve net energy gain in nuclear fusion reaction, marking a historic step toward unlimited clean energy.',
    content: `In a historic achievement, researchers at the National Ignition Facility have successfully produced more energy from a nuclear fusion reaction than was used to initiate it. This breakthrough represents a major milestone in the decades-long quest for clean, virtually unlimited energy.

Nuclear fusion, the process that powers the sun, combines light atomic nuclei to form heavier ones, releasing enormous amounts of energy. Unlike nuclear fission used in current power plants, fusion produces no long-lived radioactive waste and uses abundant fuel sources.

While commercial fusion power plants are still years away, this achievement proves that fusion energy is scientifically feasible. The next challenges involve scaling up the technology and making it economically viable for widespread energy production.`,
    category: 'Physics',
    categorySlug: 'physics',
    date: 'Oct 25, 2025',
    readTime: '9 min read',
    slug: 'nuclear-fusion-clean-energy-breakthrough',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=600&fit=crop',
    author: 'Dr. James Park',
    authorBio: 'Nuclear physicist and fusion energy researcher.',
  },
  {
    id: '5',
    title: 'AI Language Models Reach New Heights in Scientific Research',
    excerpt: 'Advanced AI systems are now capable of conducting literature reviews, generating hypotheses, and even designing experiments.',
    content: `Artificial intelligence has become an indispensable tool in scientific research, with the latest language models demonstrating unprecedented capabilities in understanding and generating scientific content. These AI systems can now analyze thousands of research papers, identify patterns, and suggest novel research directions.

Recent applications include drug discovery, where AI models predict molecular interactions and suggest promising compounds for testing. In materials science, AI has helped discover new materials with specific properties by analyzing vast databases of chemical compounds.

The integration of AI in research raises important questions about the nature of scientific discovery and the role of human creativity. While AI can process information at superhuman speeds, human scientists remain essential for asking the right questions and interpreting results in meaningful contexts.`,
    category: 'AI & Machine Learning',
    categorySlug: 'ai-ml',
    date: 'Oct 24, 2025',
    readTime: '6 min read',
    slug: 'ai-language-models-scientific-research',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop',
    author: 'Dr. Lisa Anderson',
    authorBio: 'AI researcher focusing on applications of machine learning in scientific discovery.',
  },
  {
    id: '6',
    title: 'Revolutionary Battery Technology Promises 1000-Mile Electric Vehicles',
    excerpt: 'New solid-state battery design achieves unprecedented energy density, potentially transforming electric vehicle industry.',
    content: `Researchers have developed a solid-state battery technology that could enable electric vehicles to travel over 1000 miles on a single charge. The breakthrough involves replacing liquid electrolytes with solid materials, dramatically increasing energy density while improving safety.

Traditional lithium-ion batteries face limitations in energy density and safety concerns due to flammable liquid electrolytes. Solid-state batteries eliminate these issues while offering faster charging times and longer lifespans.

Major automakers are investing billions in solid-state battery technology, with commercial production expected within the next five years. This advancement could finally make electric vehicles competitive with gasoline cars in terms of range and convenience, accelerating the transition to sustainable transportation.`,
    category: 'Technology News',
    categorySlug: 'tech-news',
    date: 'Oct 23, 2025',
    readTime: '5 min read',
    slug: 'solid-state-battery-electric-vehicles',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&h=600&fit=crop',
    author: 'Mark Thompson',
    authorBio: 'Technology journalist covering clean energy and transportation innovations.',
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((article) => article.categorySlug === categorySlug);
}

export function getFeaturedArticle(): Article {
  return articles[0];
}

export function getLatestArticles(limit?: number): Article[] {
  return limit ? articles.slice(0, limit) : articles;
}
