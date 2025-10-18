export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    date: string;
    image: string;
    tags: string[];
}

export const blogPosts: BlogPost[] = [
    {
        id: '1',
        slug: 'getting-started-with-open-source',
        title: 'Getting Started with Open Source Development',
        excerpt: 'A comprehensive guide for beginners who want to start contributing to open source projects.',
        content: `
# Getting Started with Open Source Development

Open source development is one of the most rewarding ways to improve your programming skills while contributing to the global developer community. This guide will help you take your first steps into the world of open source.

## What is Open Source?

Open source software is software with source code that anyone can inspect, modify, and enhance. The source code is made available to the public, and anyone can contribute to its development.

## Benefits of Contributing to Open Source

1. **Improve your coding skills** - Working on real projects with experienced developers
2. **Build your portfolio** - Showcase your contributions to potential employers
3. **Learn from the community** - Get feedback and guidance from experienced developers
4. **Make a difference** - Contribute to software that millions of people use

## How to Get Started

### 1. Choose a Project
Start with projects that interest you or align with your learning goals. Look for:
- Good documentation
- Active community
- Beginner-friendly issues
- Technologies you want to learn

### 2. Read the Documentation
Before contributing, make sure to:
- Read the README file
- Check the contributing guidelines
- Understand the codebase structure
- Look at existing issues and discussions

### 3. Start Small
Begin with:
- Documentation improvements
- Bug fixes
- Small feature additions
- Testing and reporting issues

### 4. Follow Best Practices
- Write clear commit messages
- Follow the project's coding standards
- Test your changes thoroughly
- Be respectful in discussions

## Conclusion

Open source contribution is a journey that starts with a single commit. Don't be afraid to make mistakes - the community is generally welcoming and helpful to newcomers. Start small, be consistent, and you'll see your skills grow rapidly.

Happy coding!
    `,
        author: 'Aman Kumar',
        date: '2024-01-15',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop&crop=center',
        tags: ['Open Source', 'Development', 'GitHub', 'Community']
    },
    {
        id: '2',
        slug: 'linux-command-line-basics',
        title: 'Linux Command Line Basics for Beginners',
        excerpt: 'Essential Linux commands every developer should know to boost productivity.',
        content: `
# Linux Command Line Basics for Beginners

The command line is a powerful tool that can significantly boost your productivity as a developer. This guide covers the essential Linux commands every beginner should know.

## Navigation Commands

### pwd - Print Working Directory
Shows your current location in the file system.

\`\`\`bash
pwd
\`\`\`

### ls - List Directory Contents
Lists files and directories in the current location.

\`\`\`bash
ls                    # Basic listing
ls -l                 # Detailed listing
ls -la                # Include hidden files
ls -lh                # Human-readable file sizes
\`\`\`

### cd - Change Directory
Navigate between directories.

\`\`\`bash
cd /home/user         # Absolute path
cd Documents          # Relative path
cd ..                 # Go up one level
cd ~                  # Go to home directory
\`\`\`

## File Operations

### mkdir - Make Directory
Create new directories.

\`\`\`bash
mkdir new_folder
mkdir -p path/to/nested/folders
\`\`\`

### touch - Create Empty File
Create new files or update timestamps.

\`\`\`bash
touch new_file.txt
\`\`\`

### cp - Copy Files
Copy files and directories.

\`\`\`bash
cp file.txt backup.txt
cp -r folder/ backup_folder/
\`\`\`

### mv - Move/Rename Files
Move or rename files and directories.

\`\`\`bash
mv old_name.txt new_name.txt
mv file.txt /path/to/destination/
\`\`\`

### rm - Remove Files
Delete files and directories.

\`\`\`bash
rm file.txt
rm -r folder/
rm -rf folder/        # Force remove (be careful!)
\`\`\`

## Text Processing

### cat - Display File Contents
Show the contents of a file.

\`\`\`bash
cat file.txt
\`\`\`

### grep - Search Text
Search for patterns in files.

\`\`\`bash
grep "search_term" file.txt
grep -r "pattern" folder/
grep -i "case_insensitive" file.txt
\`\`\`

### head and tail - View File Parts
Show the beginning or end of a file.

\`\`\`bash
head -n 10 file.txt    # First 10 lines
tail -n 5 file.txt     # Last 5 lines
tail -f logfile.txt    # Follow file changes
\`\`\`

## System Information

### ps - Process Status
Show running processes.

\`\`\`bash
ps aux                # All processes
ps aux | grep chrome  # Filter processes
\`\`\`

### top - System Monitor
Real-time system information.

\`\`\`bash
top
\`\`\`

### df - Disk Usage
Show disk space usage.

\`\`\`bash
df -h                 # Human-readable format
\`\`\`

## Conclusion

These commands form the foundation of Linux command line usage. Practice them regularly, and you'll find yourself becoming more efficient with your development workflow.

Remember: The command line is your friend, not your enemy. Embrace it, and it will serve you well throughout your development journey.
    `,
        author: 'Priya Sharma',
        date: '2024-01-10',
        image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&h=400&fit=crop&crop=center',
        tags: ['Linux', 'Command Line', 'Terminal', 'Productivity']
    },
    {
        id: '3',
        slug: 'git-workflow-best-practices',
        title: 'Git Workflow Best Practices',
        excerpt: 'Learn how to use Git effectively for collaborative development and version control.',
        content: `
# Git Workflow Best Practices

Git is an essential tool for modern software development. This guide covers best practices for using Git effectively in collaborative projects.

## Basic Git Concepts

### Repository
A repository (repo) is a collection of files and their complete history.

### Commit
A commit is a snapshot of your project at a specific point in time.

### Branch
A branch is a parallel version of your code that can be developed independently.

### Remote
A remote is a version of your repository hosted on a server (like GitHub).

## Essential Git Commands

### Initial Setup
\`\`\`bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
\`\`\`

### Starting a Project
\`\`\`bash
git init                    # Initialize repository
git clone <url>             # Clone existing repository
\`\`\`

### Basic Workflow
\`\`\`bash
git add .                   # Stage all changes
git add file.txt            # Stage specific file
git commit -m "Message"      # Commit changes
git push origin main         # Push to remote
\`\`\`

### Branching
\`\`\`bash
git branch                   # List branches
git branch feature-branch    # Create new branch
git checkout feature-branch  # Switch to branch
git merge feature-branch     # Merge branch
\`\`\`

## Best Practices

### 1. Write Clear Commit Messages
- Use imperative mood ("Add feature" not "Added feature")
- Keep first line under 50 characters
- Include details in the body if needed

### 2. Use Feature Branches
- Create separate branches for features
- Keep main branch stable
- Use descriptive branch names

### 3. Regular Commits
- Commit often with logical units of work
- Don't commit broken code
- Test before committing

### 4. Pull Before Push
- Always pull latest changes before pushing
- Resolve conflicts before pushing

## Common Workflows

### Feature Development
\`\`\`bash
git checkout -b feature/new-feature
# Make changes
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
# Create pull request
\`\`\`

### Bug Fixes
\`\`\`bash
git checkout -b bugfix/issue-description
# Fix the bug
git add .
git commit -m "Fix: resolve issue description"
git push origin bugfix/issue-description
\`\`\`

## Conclusion

Mastering Git takes time and practice. Start with these basics and gradually incorporate more advanced features as you become comfortable. Remember, Git is a tool to help you work more efficiently - don't let it become a barrier to your development process.
    `,
        author: 'Rahul Singh',
        date: '2024-01-05',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop&crop=center',
        tags: ['Git', 'Version Control', 'Collaboration', 'Development']
    }
];
