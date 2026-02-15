import React from 'react';
import ScrollReveal from './ScrollReveal';

const tags = [
    "Adventurous", "Autonomous", "Bold", "Collaborative", "Curious",
    "Design Driven", "Ego-Free", "Empowering", "Entrepreneurial", "Fast Paced",
    "Fearless", "Forward Thinking", "Friendly", "Inclusive", "Kind"
];

const Culture: React.FC = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
            <h2 className="font-family-arizona-flare-condensed font-[300] text-5xl md:text-7xl leading-[0.9] tracking-[-0.02em] uppercase mb-12 text-center md:text-left">
                Find your culture
            </h2>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                {tags.map((tag, index) => (
                    <ScrollReveal key={index} delay={index * 0.05} width="fit-content">
                        <button
                            className="px-8 py-3 rounded-full border border-black/10 text-lg font-medium hover:border-black hover:bg-black hover:text-white transition-all bg-white hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
                        >
                            {tag}
                        </button>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
};

export default Culture;
