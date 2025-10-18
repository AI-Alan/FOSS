export interface Faculty {
    id: string;
    name: string;
    title: string;
    department: string;
    bio: string;
    image: string;
    expertise: string[];
    socialLinks: {
        linkedin?: string;
        github?: string;
        twitter?: string;
        email?: string;
        website?: string;
    };
    researchInterests?: string[];
    publications?: string[];
}

export const facultyMembers: Faculty[] = [
    {
        id: '1',
        name: 'Dr.  Mustafa',
        title: 'Professor',
        department: 'Computer Science & Engineering',
        bio: 'Professor of Computer Science with expertise in open source software development and research. Leading researcher in distributed systems and cloud computing.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
        expertise: ['Open Source Software', 'Distributed Systems', 'Cloud Computing', 'Machine Learning'],
        socialLinks: {
            linkedin: 'https://linkedin.com/in/sarah-ahmed',
            github: 'https://github.com/sarah-ahmed',
            email: 'sarah.ahmed@nitsri.ac.in',
            website: 'https://sarah-ahmed.nitsri.ac.in'
        },
        researchInterests: [
            'Open Source Software Development',
            'Distributed Systems',
            'Cloud Computing',
            'Machine Learning Applications'
        ],
        publications: [
            'Open Source Software in Academic Research',
            'Distributed Systems for Cloud Computing',
            'Machine Learning in Open Source Projects'
        ]
    },
    {
        id: '2',
        name: 'Dr. Rajesh Kumar',
        title: 'Associate Professor',
        department: 'Computer Science & Engineering',
        bio: 'Associate Professor specializing in software engineering and open source methodologies. Active contributor to various open source projects.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
        expertise: ['Software Engineering', 'Open Source Methodologies', 'Agile Development', 'Version Control Systems'],
        socialLinks: {
            linkedin: 'https://linkedin.com/in/rajesh-kumar',
            github: 'https://github.com/rajesh-kumar',
            email: 'rajesh.kumar@nitsri.ac.in'
        },
        researchInterests: [
            'Software Engineering Practices',
            'Open Source Development Methodologies',
            'Agile Software Development',
            'Version Control and Collaboration'
        ],
        publications: [
            'Agile Development in Open Source Projects',
            'Version Control Best Practices',
            'Collaborative Software Development'
        ]
    },
    {
        id: '3',
        name: 'Dr. Priya Sharma',
        title: 'Assistant Professor',
        department: 'Computer Science & Engineering',
        bio: 'Assistant Professor with focus on web technologies and open source frameworks. Passionate about teaching modern web development practices.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face',
        expertise: ['Web Technologies', 'JavaScript Frameworks', 'Database Systems', 'API Development'],
        socialLinks: {
            linkedin: 'https://linkedin.com/in/priya-sharma',
            github: 'https://github.com/priya-sharma',
            email: 'priya.sharma@nitsri.ac.in',
            website: 'https://priya-sharma.nitsri.ac.in'
        },
        researchInterests: [
            'Modern Web Technologies',
            'JavaScript Frameworks',
            'Database Design',
            'API Development and Integration'
        ],
        publications: [
            'Modern Web Development with Open Source Tools',
            'JavaScript Framework Comparison',
            'Database Design for Web Applications'
        ]
    }
];
