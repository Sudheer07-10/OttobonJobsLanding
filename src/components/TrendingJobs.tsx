import React from 'react';
import ScrollReveal from './ScrollReveal';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const jobs = [
    {
        company: 'Bowery',
        logo: 'https://logo.clearbit.com/boweryfarming.com',
        role: 'General Manager of Farm Operations',
        location: 'Arlington',
        employees: [
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=60',
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=60',
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=60'
        ],
        count: 3
    },
    {
        company: 'Cartloop',
        logo: 'https://logo.clearbit.com/cartloop.io',
        role: 'Product Designer (Remote)',
        location: 'Barcelona',
        employees: [
            'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop&q=60',
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&q=60'
        ],
        count: 3
    },
    {
        company: 'Faire',
        logo: 'https://logo.clearbit.com/faire.com',
        role: 'International Payroll Manager',
        location: 'Amsterdam',
        employees: [
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&q=60',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=60'
        ],
        count: 2
    },
    {
        company: 'Patreon',
        logo: 'https://logo.clearbit.com/patreon.com',
        role: 'Senior Frontend Engineer, Trust & ...',
        location: 'New York',
        employees: [
            'https://images.unsplash.com/photo-1554151228-14d9def656ec?w=100&h=100&fit=crop&q=60',
            'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&q=60'
        ],
        count: 4
    }
];

const TrendingJobs: React.FC = () => {
    return (
        <section id="move" className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
            <div className="flex justify-between items-end mb-16">
                <h2 className="font-family-arizona-flare-condensed font-[300] text-5xl md:text-7xl leading-[0.9] tracking-[-0.02em] uppercase">
                    Trending jobs
                </h2>
                <Link to="/candidate-signup" className="flex items-center text-lg font-medium hover:opacity-60 transition-opacity pb-2 border-b border-black">
                    View all <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {jobs.map((job, index) => (
                    <ScrollReveal key={index} delay={index * 0.1}>
                        <div className="border border-black/10 rounded-xl p-8 bg-white hover:border-black transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between h-full min-h-[320px] group cursor-pointer">
                            <div>
                                <div className="flex justify-between items-start mb-8">
                                    <div className="w-12 h-12 rounded-lg border border-black/10 flex items-center justify-center bg-white group-hover:bg-brand-yellow/10 transition-colors">
                                        <img src={job.logo} alt={job.company} loading="lazy" width="32" height="32" className="w-8 h-8 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </div>

                                <h3 className="font-family-arizona-flare-condensed text-3xl mb-2 leading-[0.9] tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-black group-hover:to-gray-600 transition-all">{job.role}</h3>
                                <p className="text-black/60 text-sm font-sans mb-8">{job.company} · {job.location}</p>
                            </div>

                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="flex -space-x-3">
                                        {job.employees.map((img, i) => (
                                            <img key={i} src={img} alt="Employee" loading="lazy" width="32" height="32" className="w-8 h-8 rounded-full border-2 border-white object-cover grayscale opacity-70 group-hover:grayscale-0 transition-all" />
                                        ))}
                                        <div className="w-8 h-8 rounded-full border-2 border-white bg-black/5 flex items-center justify-center text-xs font-bold text-black/60">
                                            +{job.count}
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold text-black/40 uppercase tracking-wider">Active Employees</span>
                                </div>

                                <Link to="/candidate-signup" className="block w-full text-center bg-transparent text-black border border-black rounded-lg py-3 text-sm font-medium group-hover:bg-black group-hover:text-white transition-all shadow-sm">
                                    Apply Direct
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
};
export default TrendingJobs;
