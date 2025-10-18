import Image from 'next/image';
import Link from 'next/link';
import { BlogPost } from '@/data/blogs';

interface BlogCardProps {
    post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <article className="bg-fossWhite rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48">
                <Image
                    src={post.image}
                    alt={`${post.title} - Blog post by ${post.author} on FOSS NIT Srinagar blog`}
                    fill
                    className="object-cover"
                />
            </div>
            <div className="p-6">
                <div className="flex items-center text-sm text-fossGray mb-3">
                    <span>{post.author}</span>
                    <span className="mx-2">•</span>
                    <span>{formatDate(post.date)}</span>
                </div>
                <h3 className="text-xl font-bold text-fossBlack mb-3 line-clamp-2">
                    {post.title}
                </h3>
                <p className="text-fossGray text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="px-2 py-1 bg-fossGray text-fossBlack text-xs rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center text-fossBlue hover:text-fossYellow font-semibold transition-colors duration-200"
                >
                    Read More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </article>
    );
};

export default BlogCard;
