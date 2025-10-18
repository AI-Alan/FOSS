import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blogs';
import Image from 'next/image';
import Link from 'next/link';

interface BlogPostPageProps {
    params: {
        slug: string;
    };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
    const post = blogPosts.find(p => p.slug === params.slug);

    if (!post) {
        notFound();
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-fossBlue to-fossBlack text-fossWhite">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="flex items-center justify-center text-fossGray mb-4">
                            <span>{post.author}</span>
                            <span className="mx-2">•</span>
                            <span>{formatDate(post.date)}</span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold mb-6">
                            {post.title}
                        </h1>
                        <p className="text-xl text-fossGray mb-8">
                            {post.excerpt}
                        </p>
                        <div className="flex flex-wrap justify-center gap-2">
                            {post.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-fossYellow text-fossBlack text-sm rounded-full font-medium"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Article Content */}
            <article className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-fossWhite rounded-lg shadow-lg overflow-hidden">
                        <div className="relative h-64 md:h-96">
                            <Image
                                src={post.image}
                                alt={`${post.title} - Featured image for blog post by ${post.author}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-8 md:p-12">
                            <div className="prose prose-lg max-w-none">
                                <div
                                    className="whitespace-pre-wrap"
                                    dangerouslySetInnerHTML={{
                                        __html: post.content.replace(/\n/g, '<br />').replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            {/* Author Info */}
            <section className="py-20 bg-fossGray">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-fossWhite rounded-lg shadow-lg p-8">
                        <div className="flex items-center space-x-6">
                            <div className="w-16 h-16 bg-fossBlue rounded-full flex items-center justify-center">
                                <span className="text-fossWhite font-bold text-xl">
                                    {post.author.split(' ').map(n => n[0]).join('')}
                                </span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-fossBlack mb-2">
                                    {post.author}
                                </h3>
                                <p className="text-fossGray">
                                    Community member and contributor to FOSS NIT Srinagar
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Posts */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-fossBlack text-center mb-12">
                        More from Our Blog
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts
                            .filter(p => p.slug !== params.slug)
                            .slice(0, 3)
                            .map((relatedPost) => (
                                <div key={relatedPost.id} className="bg-fossWhite rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                    <div className="relative h-48">
                                        <Image
                                            src={relatedPost.image}
                                            alt={`${relatedPost.title} - Related blog post by ${relatedPost.author}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center text-sm text-fossGray mb-3">
                                            <span>{relatedPost.author}</span>
                                            <span className="mx-2">•</span>
                                            <span>{formatDate(relatedPost.date)}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-fossBlack mb-3 line-clamp-2">
                                            {relatedPost.title}
                                        </h3>
                                        <p className="text-fossGray text-sm mb-4 line-clamp-3">
                                            {relatedPost.excerpt}
                                        </p>
                                        <Link
                                            href={`/blogs/${relatedPost.slug}`}
                                            className="inline-flex items-center text-fossBlue hover:text-fossYellow font-semibold transition-colors duration-200"
                                        >
                                            Read More
                                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link
                            href="/blogs"
                            className="inline-flex items-center bg-fossBlue text-fossWhite px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
                        >
                            View All Posts
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Back to Blog */}
            <section className="py-20 bg-fossBlue text-fossWhite">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-6">
                        Enjoyed This Article?
                    </h2>
                    <p className="text-xl text-fossGray mb-8 max-w-3xl mx-auto">
                        Check out more articles from our community and consider contributing your own insights.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/blogs"
                            className="bg-fossYellow text-fossBlack px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-colors duration-200 shadow-lg"
                        >
                            Browse All Posts
                        </Link>
                        <Link
                            href="/about"
                            className="border-2 border-fossWhite text-fossWhite px-8 py-4 rounded-lg font-semibold text-lg hover:bg-fossWhite hover:text-fossBlack transition-colors duration-200"
                        >
                            Join Our Community
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

// Generate static params for all blog posts
export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}
