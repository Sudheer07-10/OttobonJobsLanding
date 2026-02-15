import React from 'react';
import { m } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
    return (
        <section className="relative w-full min-h-screen bg-[url('/hero-bg.jpg')] bg-cover bg-center overflow-hidden flex flex-col items-center justify-center pt-32 pb-20 px-6">

            {/* Soft Gradient Background */}
            <div className="absolute top-0 right-0 w-[50%] h-[80%] bg-gradient-to-b from-[#ffecd2] to-transparent opacity-60 blur-[120px] rounded-full pointer-events-none -mr-20 -mt-20"></div>

            {/* Main Content */}
            <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">

                {/* Heading */}
                <h1 className="text-black mb-6 leading-none flex flex-col w-full max-w-4xl mx-auto">
                    <m.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="font-family-arizona-flare-condensed font-[300] text-[40px] md:text-[72px] leading-[0.85] tracking-[-0.025em] uppercase text-left"
                    >
                        Trust the path
                    </m.span>

                    <m.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="font-family-arizona-flare-condensed font-[300] text-[40px] md:text-[72px] leading-[0.85] tracking-[-0.02em] uppercase italic ml-auto text-right"
                    >
                        Deliver with <br className="hidden md:block" /> certainty.
                    </m.span>
                </h1>

                {/* Subtext */}
                <m.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                    className="text-black/60 text-lg md:text-xl max-w-lg mx-auto mb-10 font-sans leading-relaxed"
                >
                    The global platform for all professional services. <br className="hidden md:block" />
                    Land your dream role.
                </m.p>

                {/* CTA Button */}
                <m.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
                >
                    <Link to="/candidate-signup">
                        <m.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            animate={{
                                boxShadow: ["0 0 0 0px rgba(0, 0, 0, 0)", "0 0 0 10px rgba(0, 0, 0, 0.1)", "0 0 0 0px rgba(0, 0, 0, 0)"]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="bg-black text-white px-8 py-3.5 rounded-lg text-lg font-medium hover:bg-black/90 transition-colors shadow-sm"
                        >
                            Start for free
                        </m.button>
                    </Link>
                </m.div>



            </div>


        </section>
    );
};

export default Hero;
