export interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    image: string;
    socialLinks: {
        github?: string;
        linkedin?: string;
        twitter?: string;
    };
    year?: string;
    branch?: string;
}

export const teamMembers: TeamMember[] = [
    {
        id: '1',
        name: 'Akshit Bharadwaj',
        role: 'FOSS Club Lead',
        bio: 'Leading the FOSS community at NIT Srinagar with passion for open source development and community building.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
        socialLinks: {
            linkedin: 'https://linkedin.com/in/akshit-bharadwaj',
            github: 'https://github.com/akshit-bharadwaj'
        },
        year: 'Final Year',
        branch: 'Computer Science & Engineering'
    },
    {
        id: '2',
        name: 'Janvi Sharma',
        role: 'Core Member',
        bio: 'Final year CSE student passionate about open source and community building.',
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
        socialLinks: {
            github: 'https://github.com/janvi-sharma',
            linkedin: 'https://linkedin.com/in/janvi-sharma',
            twitter: 'https://twitter.com/janvi_sharma'
        },
        year: 'Final Year',
        branch: 'Computer Science & Engineering'
    },
    {
        id: '3',
        name: 'Ashutosh Rajpoot',
        role: 'Core Member',
        bio: 'Tech enthusiast and open source contributor with experience in web development.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
        socialLinks: {
            github: 'https://github.com/ashutosh-rajpoot',
            linkedin: 'https://linkedin.com/in/ashutosh-rajpoot'
        },
        year: '3rd Year',
        branch: 'Computer Science & Engineering'
    },
    {
        id: '4',
        name: 'Aman Kumar Yadav',
        role: 'Core Member',
        bio: 'Full-stack developer and open source advocate with expertise in React and Node.js.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face',
        socialLinks: {
            github: 'https://github.com/aman-kumar-yadav',
            linkedin: 'https://linkedin.com/in/aman-kumar-yadav',
            twitter: 'https://twitter.com/aman_kumar_yadav'
        },
        year: '3rd Year',
        branch: 'Computer Science & Engineering'
    },
    {
        id: '5',
        name: 'Vinod Akshat',
        role: 'Core Member',
        bio: 'Organizing workshops and events to promote open source culture in the community.',
        image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=300&fit=crop&crop=face',
        socialLinks: {
            linkedin: 'https://linkedin.com/in/vinod-akshat'
        },
        year: '2nd Year',
        branch: 'Computer Science & Engineering'
    },
    {
        id: '6',
        name: 'Vikram Kumar',
        role: 'Community Manager',
        bio: 'Building and nurturing the FOSS community through engagement and outreach.',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face',
        socialLinks: {
            github: 'https://github.com/vikram-kumar',
            linkedin: 'https://linkedin.com/in/vikram-kumar'
        },
        year: 'Final Year',
        branch: 'Information Technology'
    }
];
