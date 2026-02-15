import React from 'react';
import ScrollReveal from './ScrollReveal';
import { UserCheck, MessageCircle, Zap } from 'lucide-react';

const Features: React.FC = () => {
    return (
        <section id="about" className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24">
                <h2 className="font-family-arizona-flare-condensed font-[300] text-6xl md:text-8xl leading-[0.85] tracking-[-0.02em] uppercase max-w-2xl">
                    Your new path <br /> <span className="italic">to hired.</span>
                </h2>
                <button className="bg-black text-white px-8 py-3.5 rounded-lg text-lg font-medium hover:bg-black/80 transition-transform active:scale-95 mt-8 md:mt-0 shadow-sm">
                    Get started free
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                <ScrollReveal delay={0.1}>
                    <div className="space-y-6">
                        <div className="w-16 h-16 flex items-center justify-center bg-black/5 rounded-full">
                            <UserCheck className="w-8 h-8 text-black" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-sans font-medium tracking-tight">Apply to humans</h3>
                        <p className="text-black/60 text-lg leading-relaxed font-sans">
                            72% of applications are never seen by a human! With Ottobon you skip the line and go direct to the hiring team.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <div className="space-y-6">
                        <div className="w-16 h-16 flex items-center justify-center bg-black/5 rounded-full">
                            <MessageCircle className="w-8 h-8 text-black" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-sans font-medium tracking-tight">Instantly stand out</h3>
                        <p className="text-black/60 text-lg leading-relaxed font-sans">
                            Showcase your projects, passions and work ethos with Ottobon Profile to stand out from the crowd.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                    <div className="space-y-6">
                        <div className="w-16 h-16 flex items-center justify-center bg-black/5 rounded-full">
                            <Zap className="w-8 h-8 text-black" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-sans font-medium tracking-tight">Real time feedback</h3>
                        <p className="text-black/60 text-lg leading-relaxed font-sans">
                            Don't get ghosted! Get feedback & notifications with every application, so that you're never left wondering.
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default Features;

