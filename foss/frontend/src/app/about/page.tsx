import SectionHeading from '@/components/SectionHeading';
import Image from 'next/image';

export default function About() {
    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-fossGreen to-fossDark text-fossWhite relative">
                {/* Background Logo */}
                <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                    <Image
                        src="/fosslogo.png"
                        alt="FOSS NIT Srinagar - Free and Open Source Software community logo background"
                        width={400}
                        height={400}
                        className="w-full h-auto object-contain"
                    />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-fossDark bg-opacity-30"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        About FOSS NIT Srinagar
                    </h1>
                    <p className="text-xl md:text-2xl text-fossTextSecondary max-w-3xl mx-auto">
                        Empowering the next generation of developers through open source education and collaboration
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="bg-fossWhite p-8 rounded-lg shadow-lg">
                            <div className="w-16 h-16 bg-fossBlue rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-fossBlack mb-4">Our Mission</h2>
                            <p className="text-fossGray leading-relaxed">
                                To promote and advance the use of free and open source software among students,
                                faculty, and the broader community. We aim to create a collaborative environment
                                where individuals can learn, contribute, and innovate using open source technologies.
                            </p>
                        </div>
                        <div className="bg-fossWhite p-8 rounded-lg shadow-lg">
                            <div className="w-16 h-16 bg-fossYellow rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-fossBlack mb-4">Our Vision</h2>
                            <p className="text-fossGray leading-relaxed">
                                To become a leading open source community that bridges the gap between academia
                                and industry, fostering innovation and contributing to the global open source ecosystem.
                                We envision a future where every student has the opportunity to contribute to meaningful projects.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do */}
            <section className="py-20 bg-fossGray">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="What We Do"
                        subtitle="Our activities and initiatives to promote open source culture"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                        <div className="bg-fossWhite p-6 rounded-lg shadow-lg">
                            <div className="w-12 h-12 bg-fossBlue rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-3">Workshops & Training</h3>
                            <p className="text-fossGray">
                                Regular workshops on Git, Linux, web development, and other open source technologies.
                            </p>
                        </div>
                        <div className="bg-fossWhite p-6 rounded-lg shadow-lg">
                            <div className="w-12 h-12 bg-fossYellow rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-3">Community Building</h3>
                            <p className="text-fossGray">
                                Creating a supportive environment for students to learn and grow together.
                            </p>
                        </div>
                        <div className="bg-fossWhite p-6 rounded-lg shadow-lg">
                            <div className="w-12 h-12 bg-fossBlue rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-3">Project Contributions</h3>
                            <p className="text-fossGray">
                                Encouraging and facilitating contributions to real-world open source projects.
                            </p>
                        </div>
                        <div className="bg-fossWhite p-6 rounded-lg shadow-lg">
                            <div className="w-12 h-12 bg-fossYellow rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-3">Mentorship</h3>
                            <p className="text-fossGray">
                                Pairing experienced developers with newcomers to guide their learning journey.
                            </p>
                        </div>
                        <div className="bg-fossWhite p-6 rounded-lg shadow-lg">
                            <div className="w-12 h-12 bg-fossBlue rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-3">Hackathons</h3>
                            <p className="text-fossGray">
                                Organizing coding competitions and hackathons to foster innovation and creativity.
                            </p>
                        </div>
                        <div className="bg-fossWhite p-6 rounded-lg shadow-lg">
                            <div className="w-12 h-12 bg-fossYellow rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-3">Documentation</h3>
                            <p className="text-fossGray">
                                Creating and maintaining documentation for open source projects and learning resources.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Our Values"
                        subtitle="The principles that guide our community"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                        <div className="flex items-start space-x-4">
                            <div className="w-8 h-8 bg-fossBlue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <svg className="w-4 h-4 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-fossBlack mb-2">Openness</h3>
                                <p className="text-fossGray">
                                    We believe in transparency, collaboration, and sharing knowledge freely with the community.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="w-8 h-8 bg-fossYellow rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <svg className="w-4 h-4 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-fossBlack mb-2">Inclusivity</h3>
                                <p className="text-fossGray">
                                    We welcome everyone regardless of their background, experience level, or technical expertise.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="w-8 h-8 bg-fossBlue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <svg className="w-4 h-4 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-fossBlack mb-2">Innovation</h3>
                                <p className="text-fossGray">
                                    We encourage creative thinking and the development of innovative solutions to real-world problems.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="w-8 h-8 bg-fossYellow rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <svg className="w-4 h-4 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-fossBlack mb-2">Learning</h3>
                                <p className="text-fossGray">
                                    We foster a culture of continuous learning and knowledge sharing among all community members.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-fossBlue text-fossWhite">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Ready to Join Our Community?
                    </h2>
                    <p className="text-xl text-fossGray mb-8 max-w-3xl mx-auto">
                        Whether you're a beginner or an experienced developer, there is a place for you in our community.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/events"
                            className="bg-fossYellow text-fossBlack px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-colors duration-200 shadow-lg"
                        >
                            Attend an Event
                        </a>
                        <a
                            href="/team"
                            className="border-2 border-fossWhite text-fossWhite px-8 py-4 rounded-lg font-semibold text-lg hover:bg-fossWhite hover:text-fossBlack transition-colors duration-200"
                        >
                            Meet the Team
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
