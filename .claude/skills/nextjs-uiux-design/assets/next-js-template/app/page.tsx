import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="container-max py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">UI/UX App</h1>
          <div className="flex gap-4">
            <Link href="/components" className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
              Components
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
              About
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container-max py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 text-balance">
          Build Beautiful Web Experiences
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          A production-ready Next.js application demonstrating modern UI/UX patterns,
          accessibility best practices, and performance optimization.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/components"
            className="button button-primary"
          >
            Explore Components
          </Link>
          <a
            href="#features"
            className="button button-secondary"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container-max py-20">
        <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Key Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.id} className="card hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-max py-20 text-center">
        <div className="card bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-12">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-lg mb-8 opacity-90">
            Use this template to build your next amazing project
          </p>
          <Link
            href="/components"
            className="button button-primary bg-white text-blue-600 hover:bg-gray-100"
          >
            View Component Library
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="container-max py-8 text-center text-gray-600 dark:text-gray-400">
          <p>Built with Next.js, React, and Tailwind CSS</p>
          <p className="mt-2 text-sm">
            © {new Date().getFullYear()} UI/UX App. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

const features = [
  {
    id: 1,
    icon: '🎨',
    title: 'Modern Design',
    description: 'Beautiful, clean UI built with Tailwind CSS and semantic HTML.',
  },
  {
    id: 2,
    icon: '♿',
    title: 'Accessible',
    description: 'WCAG 2.1 compliant with proper ARIA labels and keyboard navigation.',
  },
  {
    id: 3,
    icon: '⚡',
    title: 'Performance',
    description: 'Optimized images, code splitting, and server-side rendering.',
  },
  {
    id: 4,
    icon: '📱',
    title: 'Responsive',
    description: 'Mobile-first design that works beautifully on all screen sizes.',
  },
  {
    id: 5,
    icon: '🔒',
    title: 'Secure',
    description: 'Security headers and best practices built into the configuration.',
  },
  {
    id: 6,
    icon: '🚀',
    title: 'Type-Safe',
    description: 'Full TypeScript support with strict type checking enabled.',
  },
];
