import React from 'react';
import ScrollReveal from './ScrollReveal';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const collections = [
    {
        title: 'Women-Led',
        companies: 45,
        image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=400'
    },
    {
        title: 'Wellness',
        companies: 15,
        image: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?auto=format&fit=crop&q=80&w=400'
    },
    {
        title: 'Web 3',
        companies: 32,
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=400'
    },
    {
        title: 'Music Tech',
        companies: 24,
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400'
    }
];

const Collections: React.FC = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
            <div className="flex justify-between items-end mb-16">
                <h2 className="font-family-arizona-flare-condensed font-[300] text-5xl md:text-7xl leading-[0.9] tracking-[-0.02em] uppercase">
                    Browse Collections
                </h2>
                <a href="#move" className="flex items-center text-lg font-medium hover:opacity-60 transition-opacity pb-2 border-b border-black">
                    View all <ArrowRight className="w-5 h-5 ml-2" />
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {collections.map((collection, index) => (
                    <ScrollReveal key={index} delay={index * 0.1}>
                        <Link to="/candidate-signup" className="block group relative overflow-hidden rounded-xl h-80 border border-black/10 cursor-pointer bg-black shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                            <img
                                src={collection.image}
                                alt={collection.title}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-60"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90 group-hover:opacity-80 transition-opacity"></div>
                            <div className="absolute bottom-8 left-8 text-white transform transition-transform duration-500 group-hover:-translate-y-2">
                                <h3 className="font-family-arizona-flare-condensed text-3xl mb-2 group-hover:text-brand-yellow transition-colors">{collection.title}</h3>
                                <p className="text-sm opacity-80 font-sans tracking-wide uppercase">{collection.companies} companies</p>
                            </div>
                        </Link>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
};

export default Collections;
