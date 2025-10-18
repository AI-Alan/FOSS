interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    centered?: boolean;
    className?: string;
}

const SectionHeading = ({
    title,
    subtitle,
    centered = true,
    className = ""
}: SectionHeadingProps) => {
    return (
        <div className={`${centered ? 'text-center' : ''} ${className}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-fossNavy mb-4">
                {title}
            </h2>
            {subtitle && (
                <p className="text-lg text-fossTextSecondary max-w-2xl mx-auto">
                    {subtitle}
                </p>
            )}
            <div className="w-24 h-1 bg-fossBlue mx-auto mt-6"></div>
        </div>
    );
};

export default SectionHeading;
