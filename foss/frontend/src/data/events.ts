export interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    image: string;
    type: 'upcoming' | 'past';
    registrationLink?: string;
}

export const events: Event[] = [
    {
        id: '1',
        title: 'Open Source GALLERY TALK',
        description: 'Learn the fundamentals of open source development and contribute to real projects.',
        date: '2025-11-01',
        time: '11:00 AM',
        location: 'NIT Srinagar, COMMAN HALL',
        image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=250&fit=crop&crop=center',
        type: 'upcoming',
        registrationLink: 'https://forms.gle/example'
    },
    {
        id: '2',
        title: 'Git SET GO',
        description: 'Master version control with Git and GitHub for collaborative development.',
        date: '2025-11-01',
        time: '1:30 PM',
        location: 'NIT Srinagar,  PF3',
        image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=250&fit=crop&crop=center',
        type: 'past'
    },
    {
        id: '3',
        title: 'CODATHON',
        description: 'Explore the power of Linux command line and shell scripting.',
        date: '2025-11-01',
        time: '2:00 PM',
        location: 'NIT Srinagar, PF2',
        image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=250&fit=crop&crop=center',
        type: 'past'
    },
    {
        id: '4',
        title: 'IDEATHON',
        description: 'Monthly meetup to discuss open source projects and community initiatives.',
        date: '2025-11-01',
        time: '4:00 PM',
        location: 'NIT Srinagar, Student Center',
        image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=250&fit=crop&crop=center',
        type: 'upcoming',
        registrationLink: 'https://forms.gle/example2'
    }
];
