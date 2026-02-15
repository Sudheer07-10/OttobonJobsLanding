import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Link } from 'react-router-dom';

const JobShop: React.FC = () => {
    return (
        <section id="hire" className="relative py-32 px-6 overflow-hidden bg-white border-t border-black/10">
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="font-family-arizona-flare-condensed font-[100] text-6xl md:text-9xl tracking-[-0.02em] mb-8 leading-[0.85] uppercase">
                    Your one stop <br /> job solution.
                </h2>
                <p className="text-xl text-black/60 font-sans font-medium mb-12">
                    Join to apply to 100's of the best start up jobs.
                </p>

                <ScrollReveal delay={0.2} width="100%">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <Link to="/candidate-signup" className="bg-black text-white px-8 py-4 rounded-lg text-lg font-medium shadow-sm hover:bg-black/80 transition-all min-w-[200px] inline-block hover:scale-105 active:scale-95 duration-300">
                            Start for free
                        </Link>
                        <Link to="/company-signup" className="bg-white text-black px-8 py-4 rounded-lg text-lg font-medium border border-black/10 hover:border-black transition-all min-w-[200px] inline-block hover:scale-105 active:scale-95 duration-300">
                            Join as a company
                        </Link>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default JobShop;
