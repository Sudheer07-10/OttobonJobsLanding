import React from 'react';
import ScrollReveal from './ScrollReveal';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const companies = [
    {
        name: 'Webflow',
        logo: 'https://logo.clearbit.com/webflow.com',
        industry: 'Computer Software',
        location: 'San Francisco, CA',
        positions: 56,
        cover: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=200&fit=crop&q=60',
        employees: [
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=60',
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=60'
        ],
        count: 4,
        color: 'bg-blue-600'
    },
    {
        name: 'Patreon',
        logo: 'https://logo.clearbit.com/patreon.com',
        industry: 'Creator Tools',
        location: 'San Francisco, CA',
        positions: 59,
        cover: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=200&fit=crop&q=60',
        employees: [
            'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop&q=60',
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&q=60'
        ],
        count: 4,
        color: 'bg-red-500'
    },
    {
        name: 'Faire',
        logo: 'https://logo.clearbit.com/faire.com',
        industry: 'E-Commerce',
        location: 'San Francisco, CA',
        positions: 44,
        cover: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=200&fit=crop&q=60',
        employees: [
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&q=60',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=60'
        ],
        count: 2,
        color: 'bg-black'
    },
    {
        name: 'Breef',
        logo: 'https://logo.clearbit.com/breef.com',
        industry: 'Marketplace',
        location: 'New York, NY',
        positions: 3,
        cover: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=200&fit=crop&q=60',
        employees: [
            'https://images.unsplash.com/photo-1554151228-14d9def656ec?w=100&h=100&fit=crop&q=60'
        ],
        count: 0, // Just to show single avatar logic if needed, or matched design
        color: 'bg-pink-100'
    }
];

const TopCompanies: React.FC = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
            <div className="flex justify-between items-end mb-16">
                <h2 className="font-family-arizona-flare-condensed font-[300] text-5xl md:text-7xl leading-[0.9] tracking-[-0.02em] uppercase">
                    Top Companies
                </h2>
                <Link to="/company-signup" className="flex items-center text-lg font-medium hover:opacity-60 transition-opacity pb-2 border-b border-black">
                    View all <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {companies.map((company, index) => (
                    <ScrollReveal key={index} delay={index * 0.1}>
                        <div className="border border-black/10 rounded-xl overflow-hidden bg-white hover:border-black transition-all duration-500 hover:shadow-xl hover:-translate-y-2 flex flex-col h-full group cursor-pointer">
                            {/* Cover Image */}
                            <div className="h-40 w-full overflow-hidden relative">
                                <img src={company.cover} alt={company.name} loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                            </div>

                            <div className="p-8 pt-0 flex-1 flex flex-col relative">
                                {/* Logo overlapping */}
                                <div className="relative -mt-10 mb-6">
                                    <div className={`w-20 h-20 rounded-xl border border-black/10 flex items-center justify-center bg-white shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                                        <img src={company.logo} alt={company.name} loading="lazy" width="48" height="48" className="w-12 h-12 object-contain" />
                                    </div>
                                </div>

                                <h3 className="font-family-arizona-flare-condensed text-3xl mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-black group-hover:to-gray-600 transition-all">{company.name}</h3>
                                <p className="text-black/60 text-sm font-sans mb-6 font-medium truncate">
                                    {company.industry} · {company.location}
                                </p>

                                <Link to="/candidate-signup" className="inline-flex items-center text-sm font-bold underline decoration-1 underline-offset-4 mb-8 hover:opacity-60 transition-opacity">
                                    {company.positions} Open Positions <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                </Link>

                                <div className="mt-auto">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="flex -space-x-3">
                                            {company.employees.map((img, i) => (
                                                <img key={i} src={img} alt="Employee" loading="lazy" width="32" height="32" className="w-8 h-8 rounded-full border-2 border-white object-cover grayscale opacity-70 group-hover:grayscale-0 transition-all" />
                                            ))}
                                            {company.count > 0 && (
                                                <div className="w-8 h-8 rounded-full border-2 border-white bg-black/5 flex items-center justify-center text-xs font-bold text-black/60">
                                                    +{company.count}
                                                </div>
                                            )}
                                        </div>
                                        <span className="text-xs font-bold text-black/40 uppercase tracking-wider">Active Employees</span>
                                    </div>

                                    <Link to="/candidate-signup" className="block w-full text-center bg-transparent text-black border border-black rounded-lg py-3 text-sm font-medium hover:bg-black hover:text-white transition-all shadow-sm group-hover:shadow-md">
                                        Browse Jobs
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
};
export default TopCompanies;
