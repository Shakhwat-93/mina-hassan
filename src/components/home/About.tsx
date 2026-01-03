'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const textElements = textRef.current?.querySelectorAll('.about-text');

        textElements?.forEach((el) => {
            gsap.fromTo(el,
                { opacity: 0.2, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 80%',
                        end: 'top 50%',
                        scrub: true
                    }
                }
            );
        });

    }, []);

    return (
        <section id="about" ref={containerRef} className="py-24 md:py-40 bg-black text-white relative">
            <div className="max-w-4xl mx-auto px-4 md:px-8">
                <div ref={textRef} className="space-y-12 md:space-y-16">

                    <div className="flex flex-col gap-4">
                        <span className="text-brand-gray text-sm uppercase tracking-widest about-text">01. Profile</span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium leading-tight about-text">
                            "Efficiency is doing things right; <br />
                            <span className="text-brand-gray">effectiveness is doing the right things."</span>
                        </h2>
                        <p className="text-sm text-brand-gray mt-2 about-text">— Peter Drucker</p>
                    </div>

                    <div className="space-y-6 about-text">
                        <p className="text-lg md:text-2xl text-brand-gray leading-relaxed font-medium">
                            I am a seasoned Executive Assistant with 9 years of proven success in optimizing administrative and operational functions within dynamic corporate environments. I excel at managing complex calendars, coordinating high-level communications, and driving efficient workflows that support organizational goals and executive priorities.
                        </p>
                        <p className="text-lg md:text-2xl text-brand-gray leading-relaxed font-medium">
                            Skilled at collaborating with cross functional teams, I uphold the highest standards of professionalism and discretion. My ability to anticipate needs, lead projects, and streamline processes allows me to deliver seamless support that empowers executives to focus on strategic leadership and decision making.
                        </p>
                    </div>

                    {/* Experience & Education Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-white/10 about-text">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-6">Certifications & Education</h3>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-lg font-medium">Certified Salesforce Associate</h4>
                                    <p className="text-brand-gray">Salesforce</p>
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">Trailhead Ranger</h4>
                                    <p className="text-brand-gray">Salesforce Trailhead</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-white mb-6">Experience</h3>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-lg font-medium">Executive Assistant - Senior Operator</h4>
                                    <p className="text-brand-gray">Everest</p>
                                    <p className="text-sm text-brand-gray/60">Jun 2024 – Present</p>
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">Department Administrator, Mobility Aftermarket</h4>
                                    <p className="text-brand-gray">Bosch</p>
                                    <p className="text-sm text-brand-gray/60">Jul 2018 – Mar 2024</p>
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">Office Manager/EA to the GM</h4>
                                    <p className="text-brand-gray">Bosch</p>
                                    <p className="text-sm text-brand-gray/60">Feb 2017 – Jul 2018</p>
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">Customer Service Representative</h4>
                                    <p className="text-brand-gray">Global Payments Solution</p>
                                    <p className="text-sm text-brand-gray/60">Feb 2016 – Jan 2017</p>
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">Administrative Assistant</h4>
                                    <p className="text-brand-gray">Global Icons Agency</p>
                                    <p className="text-sm text-brand-gray/60">Aug 2015 – Jan 2016</p>
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">Teaching Assistant</h4>
                                    <p className="text-brand-gray">University of Ghana Legon</p>
                                    <p className="text-sm text-brand-gray/60">Aug 2014 – Jul 2015</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-12 border-t border-white/10 about-text">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div>
                                <h3 className="text-3xl font-bold font-heading mb-2">Expert</h3>
                                <span className="text-sm text-brand-gray">Calendar Mgmt</span>
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold font-heading mb-2">Skilled</h3>
                                <span className="text-sm text-brand-gray">Project Mgmt</span>
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold font-heading mb-2">Pro</h3>
                                <span className="text-sm text-brand-gray">Communication</span>
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold font-heading mb-2">Tech</h3>
                                <span className="text-sm text-brand-gray">Salesforce</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
