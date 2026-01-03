'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            defaults: { ease: 'power3.out' }
        });

        // Initial Reveal
        tl.fromTo('.hero-text-line',
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.15, delay: 0.5 }
        )
            .fromTo('.hero-image',
                { opacity: 0, scale: 0.9, x: 50 },
                { opacity: 1, scale: 1, x: 0, duration: 1.2 },
                '-=0.8'
            )
            .fromTo('.stat-item',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
                '-=0.5'
            )
            .fromTo('.scroll-indicator',
                { y: -20, opacity: 0 },
                { y: 0, opacity: 1, duration: 1 },
                '-=0.5'
            );

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <div ref={textRef} className="flex flex-col justify-center order-2 lg:order-1">
                        <div className="overflow-hidden mb-8">
                            <div className="flex items-center gap-2 hero-text-line">
                                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                <h2 className="text-sm font-medium uppercase tracking-widest text-brand-gray">
                                    Executive Assistant | Administrator
                                </h2>
                            </div>
                        </div>

                        <div className="overflow-hidden mb-2">
                            <h1 className="hero-text-line text-4xl md:text-7xl lg:text-8xl font-bold font-heading leading-[0.9] tracking-tighter">
                                Mina
                            </h1>
                        </div>
                        <div className="overflow-hidden mb-6">
                            <h1 className="hero-text-line text-4xl md:text-7xl lg:text-8xl font-bold font-heading leading-[0.9] tracking-tighter text-brand-gray">
                                Al-Hassan
                            </h1>
                        </div>

                        <div className="overflow-hidden mb-12">
                            <p className="hero-text-line text-base md:text-xl text-brand-gray max-w-2xl leading-relaxed">
                                I am a seasoned Executive Assistant with 9 years of proven success in optimizing administrative and operational functions within dynamic corporate environments.
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="hero-text-line flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-12 lg:mb-24">
                            <a href="#about" className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-colors w-full sm:w-auto text-center">
                                About Me
                            </a>
                            <a href="#contact" className="text-white flex items-center justify-center sm:justify-start gap-2 hover:text-brand-gray transition-colors w-full sm:w-auto px-4 py-2">
                                Let's Talk →
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 md:gap-12 border-t border-white/10 pt-12">
                            <div className="stat-item">
                                <span className="text-xs text-brand-gray uppercase tracking-widest block mb-2">Experience</span>
                                <span className="text-2xl md:text-3xl font-heading font-bold text-white italic">+09 Years</span>
                            </div>
                            <div className="stat-item">
                                <span className="text-xs text-brand-gray uppercase tracking-widest block mb-2">Efficiency</span>
                                <span className="text-2xl md:text-3xl font-heading font-bold text-white italic">100%</span>
                            </div>
                            <div className="stat-item">
                                <span className="text-xs text-brand-gray uppercase tracking-widest block mb-2">Support</span>
                                <span className="text-2xl md:text-3xl font-heading font-bold text-white italic">24/7</span>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="hero-image relative h-[400px] lg:h-[600px] w-full order-1 lg:order-2 flex items-center justify-center lg:justify-end">
                        <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl">
                            <Image
                                src="/mina-profile.jpg"
                                alt="Mina Al-Hassan"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                </div>

            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator flex flex-col items-center gap-2">
                <ArrowDown className="w-5 h-5 text-brand-gray animate-bounce" />
            </div>
        </section>
    );
}
