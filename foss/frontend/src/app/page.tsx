import HeroSection from '@/components/HeroSection';
import SectionHeading from '@/components/SectionHeading';
import EventCard from '@/components/EventCard';
import BlogCard from '@/components/BlogCard';
import { events } from '@/data/events';
import { blogPosts } from '@/data/blogs';
import Link from 'next/link';

export default function Home() {
  const upcomingEvents = events.filter(event => event.type === 'upcoming');
  const recentBlogs = blogPosts.slice(0, 3);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <HeroSection
        title="FOSS NIT Srinagar"
        subtitle="Building the Future with Open Source"
        description="Join our vibrant community of developers, contributors, and open source enthusiasts. Learn, collaborate, and make a difference in the world of free and open source software."
        ctaText="Join Our Community"
        ctaLink="/about"
        showLogo={false}
        showBackgroundLogo={false}
      />

      {/* About Section */}
      <section className="py-20 bg-fossBgLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="About FOSS NIT"
            subtitle="Empowering students through open source education and collaboration"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-fossBlue rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-fossNavy mb-2">Learn</h3>
              <p className="text-fossTextSecondary">
                Master new technologies and programming languages through hands-on workshops and projects.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fossGreen rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-fossNavy mb-2">Collaborate</h3>
              <p className="text-fossTextSecondary">
                Work with like-minded individuals on exciting open source projects and build lasting connections.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fossBlue rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-fossNavy mb-2">Innovate</h3>
              <p className="text-fossTextSecondary">
                Create innovative solutions and contribute to projects that make a real difference in the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Upcoming Events"
            subtitle="Don't miss out on our exciting workshops and meetups"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/events"
              className="inline-flex items-center bg-fossBlue text-fossWhite px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
            >
              View All Events
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Blogs Section */}
      <section className="py-20 bg-fossBgLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Latest from Our Blog"
            subtitle="Insights, tutorials, and stories from the FOSS community"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {recentBlogs.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/blogs"
              className="inline-flex items-center bg-fossGreen text-fossWhite px-8 py-3 rounded-lg font-semibold hover:bg-fossNavy transition-colors duration-200"
            >
              Read All Blogs
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-fossNavy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-fossWhite mb-6">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-fossTextLight mb-8 max-w-3xl mx-auto">
            Become part of the FOSS NIT Srinagar community and start your journey in open source development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/about"
              className="bg-fossBlue text-fossWhite px-8 py-4 rounded-lg font-semibold text-lg hover:bg-fossBlueLight transition-colors duration-200 shadow-lg"
            >
              Learn More
            </Link>
            <Link
              href="/events"
              className="border-2 border-fossWhite text-fossWhite px-8 py-4 rounded-lg font-semibold text-lg hover:bg-fossWhite hover:text-fossBlack transition-colors duration-200"
            >
              Attend Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}