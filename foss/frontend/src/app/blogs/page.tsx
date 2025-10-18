import SectionHeading from '@/components/SectionHeading';
import BlogCard from '@/components/BlogCard';
import { blogPosts } from '@/data/blogs';

export default function Blogs() {
    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-fossGreen to-fossDark text-fossWhite relative">
                {/* Background Logo */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `url('/fosslogo.png')`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center'
                    }}
                ></div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-fossDark bg-opacity-30"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        FOSS Blog
                    </h1>
                    <p className="text-xl md:text-2xl text-fossTextSecondary max-w-3xl mx-auto">
                        Insights, tutorials, and stories from the open source community
                    </p>
                </div>
            </section>

            {/* Featured Posts */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Latest Posts"
                        subtitle="Stay updated with the latest insights and tutorials"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                        {blogPosts.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-20 bg-fossGray">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Popular Topics"
                        subtitle="Explore our most discussed topics and technologies"
                    />
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-12">
                        {[
                            'Open Source',
                            'Git & GitHub',
                            'Linux',
                            'Web Development',
                            'Python',
                            'JavaScript',
                            'React',
                            'Node.js',
                            'Docker',
                            'DevOps',
                            'Machine Learning',
                            'Data Science'
                        ].map((topic, index) => (
                            <div
                                key={index}
                                className="bg-fossWhite rounded-lg p-4 text-center hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                            >
                                <span className="text-fossBlack font-medium text-sm">{topic}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Writing Guidelines */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-fossWhite rounded-lg shadow-lg p-8 md:p-12">
                        <div className="text-center mb-8">
                            <div className="w-20 h-20 bg-fossBlue rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                </svg>
                            </div>
                            <h2 className="text-3xl font-bold text-fossBlack mb-4">
                                Want to Write for Us?
                            </h2>
                            <p className="text-lg text-fossGray max-w-3xl mx-auto">
                                We welcome contributions from community members who want to share their knowledge
                                and experiences with open source technologies.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xl font-bold text-fossBlack mb-4">What We're Looking For</h3>
                                <ul className="space-y-2 text-fossGray">
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 text-fossBlue mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Tutorials and how-to guides
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 text-fossBlue mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Project showcases and case studies
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 text-fossBlue mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Industry insights and trends
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 text-fossBlue mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Personal experiences and stories
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-fossBlack mb-4">Submission Guidelines</h3>
                                <ul className="space-y-2 text-fossGray">
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 text-fossYellow mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Original content only
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 text-fossYellow mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Clear and engaging writing style
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 text-fossYellow mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Include code examples where relevant
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 text-fossYellow mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Proper attribution and citations
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="text-center mt-8">
                            <a
                                href="mailto:blog@foss-nit-srinagar.org"
                                className="inline-flex items-center bg-fossBlue text-fossWhite px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors duration-200 shadow-lg"
                            >
                                Submit Your Article
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
