import Link from 'next/link';
import Image from 'next/image';

interface HeroSectionProps {
    title: string;
    subtitle: string;
    description: string;
    ctaText?: string;
    ctaLink?: string;
    backgroundImage?: string;
    showLogo?: boolean;
    showBackgroundLogo?: boolean;
}

const HeroSection = ({
    title,
    subtitle,
    description,
    ctaText = "Get Started",
    ctaLink = "/about",
    backgroundImage,
    showLogo = false,
    showBackgroundLogo = true
}: HeroSectionProps) => {
    return (
        <section
            className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-fossNavy via-fossNavyLight to-fossDark"
            style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}
        >
            {/* Background Logo */}
            {showBackgroundLogo && !backgroundImage && (
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `url('/fosslogo.png')`,
                        backgroundSize: '80%',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center'
                    }}
                ></div>
            )}

            {/* Subtle Pattern Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-fossNavy/90 via-fossNavyLight/80 to-fossDark/90"></div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="max-w-5xl mx-auto">
                    {/* Floating Elements */}
                    <div className="absolute top-20 left-10 w-20 h-20 bg-fossBlue/20 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute top-40 right-16 w-16 h-16 bg-fossGreen/20 rounded-full blur-lg animate-pulse delay-1000"></div>
                    <div className="absolute bottom-40 left-20 w-12 h-12 bg-fossBlueLight/30 rounded-full blur-md animate-pulse delay-2000"></div>
                    {showLogo && (
                        <div className="mb-8 flex justify-center">
                            <div className="w-20 h-20">
                                <Image
                                    src="/fosslogo.png"
                                    alt="FOSS NIT Srinagar - Free and Open Source Software community logo"
                                    width={80}
                                    height={80}
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    )}
                    <h1 className="text-5xl md:text-7xl font-bold text-fossWhite mb-8 leading-tight">
                        {title}
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-fossBlueLight mb-8 font-semibold">
                        {subtitle}
                    </h2>
                    <p className="text-lg md:text-xl text-fossTextLight mb-12 max-w-4xl mx-auto leading-relaxed">
                        {description}
                    </p>
                    {ctaText && ctaLink && (
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href={ctaLink}
                                className="bg-fossBlue text-fossWhite px-10 py-5 rounded-xl font-bold text-xl hover:bg-fossBlueLight hover:scale-105 transition-all duration-300 shadow-2xl"
                            >
                                {ctaText}
                            </Link>
                            <Link
                                href="/events"
                                className="border-2 border-fossWhite text-fossWhite px-10 py-5 rounded-xl font-bold text-xl hover:bg-fossWhite hover:text-fossNavy hover:scale-105 transition-all duration-300 shadow-xl"
                            >
                                View Events
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="flex flex-col items-center">
                    <span className="text-fossTextLight text-sm mb-2">Scroll to explore</span>
                    <svg className="w-6 h-6 text-fossBlueLight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
