import SectionHeading from '@/components/SectionHeading';
import TeamCard from '@/components/TeamCard';
import FacultyCard from '@/components/FacultyCard';
import { teamMembers } from '@/data/team';
import { facultyMembers } from '@/data/faculty';

export default function Team() {
    const students = teamMembers;

    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-fossGreen to-fossDark text-fossWhite relative">
                {/* Background Logo */}
                <div
                    className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-20"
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
                        Meet Our Team
                    </h1>
                    <p className="text-xl md:text-2xl text-fossTextSecondary max-w-3xl mx-auto">
                        The passionate individuals who make FOSS NIT Srinagar possible
                    </p>
                </div>
            </section>

            {/* Faculty Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Faculty Advisors"
                        subtitle="Our guiding mentors and academic supporters"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                        {facultyMembers.map((member) => (
                            <FacultyCard key={member.id} faculty={member} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Student Team Section */}
            <section className="py-20 bg-fossGray">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Student Leadership"
                        subtitle="The student leaders driving our community forward"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                        {students.map((member) => (
                            <TeamCard key={member.id} member={member} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Team Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-fossWhite rounded-lg shadow-lg p-8 md:p-12 text-center">
                        <div className="w-20 h-20 bg-fossBlue rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-bold text-fossBlack mb-4">
                            Want to Join Our Team?
                        </h2>
                        <p className="text-lg text-fossGray mb-8 max-w-3xl mx-auto">
                            We're always looking for passionate students who want to contribute to our community.
                            Whether you're interested in organizing events, managing social media, or leading technical workshops,
                            there's a place for you in our team.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-fossBlue rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-fossBlack mb-2">Event Organizers</h3>
                                <p className="text-sm text-fossGray">
                                    Help plan and execute workshops, meetups, and hackathons
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-12 h-12 bg-fossYellow rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-fossBlack mb-2">Community Managers</h3>
                                <p className="text-sm text-fossGray">
                                    Foster engagement and build relationships within our community
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-12 h-12 bg-fossBlue rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-fossBlack mb-2">Technical Leads</h3>
                                <p className="text-sm text-fossGray">
                                    Lead technical workshops and mentor fellow students
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/events"
                                className="bg-fossBlue text-fossWhite px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors duration-200 shadow-lg"
                            >
                                Attend an Event
                            </a>
                            <a
                                href="mailto:foss@nitsri.ac.in"
                                className="border-2 border-fossBlue text-fossBlue px-8 py-4 rounded-lg font-semibold text-lg hover:bg-fossBlue hover:text-fossWhite transition-colors duration-200"
                            >
                                Contact Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Values */}
            <section className="py-20 bg-fossGray">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="What We Look For"
                        subtitle="The qualities that make a great team member"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-fossBlue rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">Passion</h3>
                            <p className="text-fossGray text-sm">
                                Genuine enthusiasm for open source and technology
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-fossYellow rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">Collaboration</h3>
                            <p className="text-fossGray text-sm">
                                Ability to work well with others and build relationships
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-fossBlue rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-fossWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">Learning</h3>
                            <p className="text-fossGray text-sm">
                                Eagerness to learn new technologies and share knowledge
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-fossYellow rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-fossBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-fossBlack mb-2">Initiative</h3>
                            <p className="text-fossGray text-sm">
                                Proactive attitude and willingness to take on challenges
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
