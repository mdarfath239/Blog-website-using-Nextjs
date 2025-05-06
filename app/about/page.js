export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-8">
          About Our Blog Platform
        </h1>

        <section className="prose dark:prose-invert max-w-none">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Welcome to our modern blog platform built with Next.js and enhanced
            with cutting-edge technologies to provide an exceptional blogging
            experience.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mt-8 mb-4">
            Key Features
          </h2>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
            <li>Server-side rendering for optimal performance</li>
            <li>Dark mode support for comfortable reading</li>
            <li>Markdown support with syntax highlighting</li>
            <li>Responsive design for all devices</li>
            <li>SEO-friendly architecture</li>
            <li>Fast page loads and smooth navigation</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mt-8 mb-4">
            Technology Stack
          </h2>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
            <li>Next.js for the framework</li>
            <li>Tailwind CSS for styling</li>
            <li>Markdown for content management</li>
            <li>Rehype and Remark for markdown processing</li>
            <li>Vercel for deployment</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mt-8 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Our mission is to provide a platform where knowledge can be shared
            easily and effectively. We believe in creating content that is
            accessible, readable, and valuable to our readers.
          </p>
        </section>
      </div>
    </div>
  );
}
