import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';

const steps = [
    {
        num: 1,
        text: "Build your new profile",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop&q=60", // Laptop/Profile
        description: "Create a standout profile that highlights your unique skills and experience."
    },
    {
        num: 2,
        text: "Discover jobs you love",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&auto=format&fit=crop&q=60", // Job board/Strategy
        description: "Browse through curated opportunities from top-tier companies."
    },
    {
        num: 3,
        text: "Apply direct to teams",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=60", // Meeting/Application
        description: "Connect directly with hiring managers and skip the ATS black hole."
    },
    {
        num: 4,
        text: "Get quick feedback",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60", // Message/Phone
        description: "Receive timely updates and constructive feedback on your applications."
    },
    {
        num: 5,
        text: "Land interviews & jobs!",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&auto=format&fit=crop&q=60", // Success/Office
        description: "Secure your dream role and take the next step in your career."
    },
];

const HowItWorks: React.FC = () => {
    const [activeStep, setActiveStep] = useState(0);

    return (
        <section id="about" className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
            <div className="text-center mb-16">
                <h2 className="font-family-arizona-flare-condensed font-[300] text-5xl md:text-7xl leading-[0.9] tracking-[-0.02em] uppercase">
                    It's simple to get started
                </h2>
            </div>

            <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-start">

                {/* Left Side: Steps List */}
                <div className="flex-1 w-full space-y-4">
                    {steps.map((step, index) => (
                        <div
                            key={step.num}
                            onClick={() => setActiveStep(index)}
                            className={`p-6 md:p-8 rounded-xl border cursor-pointer transition-all duration-300 flex items-center gap-6 group ${activeStep === index
                                ? 'bg-black border-black text-white shadow-xl scale-[1.02]'
                                : 'bg-white border-black/10 hover:border-black text-black hover:shadow-md'
                                }`}
                        >
                            <div className={`flex items-center justify-center w-12 h-12 rounded-lg font-bold text-xl transition-colors shrink-0 ${activeStep === index ? 'bg-white text-black' : 'bg-black/5 text-black/60 group-hover:bg-black/10'
                                }`}>
                                {step.num}
                            </div>
                            <div className="flex-1">
                                <h3 className={`font-family-arizona-flare-condensed text-2xl md:text-3xl tracking-wide ${activeStep === index ? 'text-white' : 'text-black/80'}`}>
                                    {step.text}
                                </h3>
                                {/* Mobile-only description for better UX */}
                                <p className={`md:hidden mt-2 text-sm font-sans ${activeStep === index ? 'text-white/80' : 'text-black/60'}`}>
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Side: Dynamic Image Preview */}
                <div className="flex-1 w-full hidden md:block sticky top-24">
                    <div className="bg-white p-3 rounded-[2rem] border border-black/5 shadow-2xl rotate-1">
                        <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-gray-100">
                            <AnimatePresence mode="wait">
                                <m.img
                                    key={activeStep}
                                    src={steps[activeStep].image}
                                    alt={steps[activeStep].text}
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            {/* Overlay Gradient for Text Readability */}
                            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>

                            {/* Description Overlay */}
                            <m.div
                                key={`desc-${activeStep}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="absolute bottom-8 left-8 right-8 text-white"
                            >
                                <p className="text-lg font-medium leading-relaxed drop-shadow-md">
                                    {steps[activeStep].description}
                                </p>
                            </m.div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default HowItWorks;
