import BlogCard from './BlogCard'

export default function RelatedArticles({ posts }) {
  if (!posts || posts.length === 0) return null

  return (
    <section className="mt-16 pt-12 border-t border-gray-100">
      <div className="text-center mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2 block">
          Keep Reading
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Related Articles
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <BlogCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  )
}
