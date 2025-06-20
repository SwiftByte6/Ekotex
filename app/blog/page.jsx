// app/blog/page.jsx
import blogPosts from '@/data/blogData.js';
import Link from 'next/link';

export const metadata = {
  title: 'Ekotex Blog | Hard Water Solutions for Every Sector',
  description: 'Explore expert insights into solving hard water problems across homes, businesses, and agriculture.',
};

export default function BlogPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-green-700">Ekotex Blog</h1>
      {blogPosts.map((post) => (
        <div key={post.slug} className="mb-6 border-b pb-4">
          <h2 className="text-2xl font-semibold">{post.title}</h2>
          <p className="text-gray-600 mb-2">{post.description}</p>
          <Link href={`/blog/${post.slug}`} className="text-green-700 hover:underline">
            Read More →
          </Link>
        </div>
      ))}
    </div>
  );
}
