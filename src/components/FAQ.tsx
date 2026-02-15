import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
    {
        question: "How much does ottobon cost?",
        answer: "ottobon is free for job seekers. We charge companies to post jobs and access our talent pool."
    },
    {
        question: "How does the matching process work?",
        answer: "Our algorithm matches your profile with companies based on your skills, preferences, and culture fit."
    },
    {
        question: "Can I apply if I'm not actively looking?",
        answer: "Absolutely! You can create a profile and set your status to 'Open to opportunities' without being active."
    },
    {
        question: "Is ottobon global?",
        answer: "Yes, we support remote jobs worldwide and have specific filters for time zones and locations."
    },
    {
        question: "Will my current employer see my profile?",
        answer: "We have privacy features that hide your profile from your current employer if you choose."
    }
];

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 md:px-12 max-w-3xl mx-auto">
            <h2 className="font-family-arizona-flare-condensed font-[300] text-5xl md:text-7xl leading-[0.9] tracking-[-0.02em] uppercase mb-16 text-center">
                FAQs
            </h2>

            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <ScrollReveal key={index} delay={index * 0.1}>
                        <div
                            className="border-b border-black/10 pb-6"
                        >
                            <button
                                className="w-full flex justify-between items-center py-4 text-left hover:opacity-60 transition-opacity group"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="font-family-arizona-flare-condensed text-2xl group-hover:pl-2 transition-all">{faq.question}</span>
                                {openIndex === index ? (
                                    <ChevronUp className="w-6 h-6 text-black group-hover:text-black/60" />
                                ) : (
                                    <ChevronDown className="w-6 h-6 text-black/40 group-hover:text-black" />
                                )}
                            </button>

                            {openIndex === index && (
                                <div className="pb-4 text-black/60 text-lg leading-relaxed font-sans animate-in fade-in slide-in-from-top-2 duration-300">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
