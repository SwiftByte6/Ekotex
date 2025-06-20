import blogData from '@/data/blogData';

export async function generateMetadata({ params }) {
  const post = blogData.find((p) => p.slug === params.slug);

  if (!post) {
    return { title: 'Post not found | Ekotex' };
  }

  return {
    title: `${post.title} | Ekotex`,
    description: post.description,
    keywords: post.keywords,
  };
}

export default function BlogDetail({ params }) {
  const post = blogData.find((p) => p.slug === params.slug);

  if (!post) {
    return <div className="p-6 text-red-500">Post not found</div>;
  }

  const formattedDate = new Date(post.publishedDate).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-green-700 mb-2">{post.title}</h1>
      <div className="text-sm text-gray-500 mb-6">
        By <span className="font-medium text-gray-700">{post.author}</span> • {formattedDate}
      </div>

      <div className="bg-green-50 border-l-4 border-green-600 p-4 mb-6 rounded">
        <p className="text-gray-800 font-medium">{post.description}</p>
      </div>

      <div className="prose prose-green prose-lg max-w-none">
        {post.content.split('\n\n').map((para, idx) => {
          // Auto-detect section headings based on known text patterns
          const isHeading = para.trim().length < 60 && /^(What|Why|The Effect|How|Benefits|Let’s|Ready|At Ekotex|Another issue|Your skin|Hard water)/i.test(para);
          return isHeading ? (
            <h2 key={idx}>{para}</h2>
          ) : (
            <p key={idx}>{para}</p>
          );
        })}
      </div>
    </div>
  );
}
