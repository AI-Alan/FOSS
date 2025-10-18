import SectionHeading from '@/components/SectionHeading';
import EventCard from '@/components/EventCard';
import { events } from '@/data/events';

export default function Events() {
    const upcomingEvents = events.filter(event => event.type === 'upcoming');
    const pastEvents = events.filter(event => event.type === 'past');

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
                        Events & Workshops
                    </h1>
                    <p className="text-xl md:text-2xl text-fossTextSecondary max-w-3xl mx-auto">
                        Join our exciting lineup of workshops, meetups, and hackathons
                    </p>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Upcoming Events"
                        subtitle="Don't miss out on these exciting opportunities"
                    />
                    {upcomingEvents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                            {upcomingEvents.map((event) => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <div className="w-24 h-24 bg-fossGray rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-12 h-12 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">No Upcoming Events</h3>
                            <p className="text-fossGray">
                                Check back soon for new events and workshops!
                            </p>
                        </div>
                    )}
                </div>
            </section>


            {/* Event Types */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Types of Events"
                        subtitle="What you can expect from our community"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-fossBlue rounded-lg flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">Workshops</h3>
                            <p className="text-fossGray text-sm">
                                Hands-on learning sessions on various technologies and tools
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-fossYellow rounded-lg flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">Meetups</h3>
                            <p className="text-fossGray text-sm">
                                Casual gatherings to discuss projects and share knowledge
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-fossBlue rounded-lg flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">Hackathons</h3>
                            <p className="text-fossGray text-sm">
                                Intensive coding competitions to build innovative solutions
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-fossYellow rounded-lg flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">Talks</h3>
                            <p className="text-fossGray text-sm">
                                Expert presentations on cutting-edge technologies and trends
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-fossBlue text-fossWhite">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Want to Stay Updated?
                    </h2>
                    <p className="text-xl text-fossGray mb-8 max-w-3xl mx-auto">
                        Follow us on social media and join our community to get notified about upcoming events.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="https://github.com/foss-nit-srinagar"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-fossYellow text-fossBlack px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-colors duration-200 shadow-lg"
                        >
                            Follow on GitHub
                        </a>
                        <a
                            href="https://linkedin.com/company/foss-nit-srinagar"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-2 border-fossWhite text-fossWhite px-8 py-4 rounded-lg font-semibold text-lg hover:bg-fossWhite hover:text-fossBlack transition-colors duration-200"
                        >
                            Connect on LinkedIn
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
