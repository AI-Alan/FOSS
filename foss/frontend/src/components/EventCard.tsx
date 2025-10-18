import Image from 'next/image';
import { Event } from '@/data/events';

interface EventCardProps {
    event: Event;
}

const EventCard = ({ event }: EventCardProps) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="bg-fossWhite rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48">
                <Image
                    src={event.image}
                    alt={`${event.title} event at FOSS NIT Srinagar - ${event.description}`}
                    fill
                    className="object-cover"
                />
                <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${event.type === 'upcoming'
                        ? 'bg-fossYellow text-fossBlack'
                        : 'bg-fossGray text-fossBlack'
                        }`}>
                        {event.type === 'upcoming' ? 'Upcoming' : 'Past'}
                    </span>
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-fossBlack mb-2">
                    {event.title}
                </h3>
                <p className="text-fossGray text-sm mb-4 line-clamp-3">
                    {event.description}
                </p>
                <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-fossGray">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {formatDate(event.date)}
                    </div>
                    <div className="flex items-center text-sm text-fossGray">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {event.time}
                    </div>
                    <div className="flex items-center text-sm text-fossGray">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {event.location}
                    </div>
                </div>
                {event.registrationLink && event.type === 'upcoming' && (
                    <a
                        href={event.registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-fossBlue text-fossWhite px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-600 transition-colors duration-200"
                    >
                        Register Now
                    </a>
                )}
            </div>
        </div>
    );
};

export default EventCard;
