import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const CompanySignup: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center bg-white">
            <div className="max-w-md w-full">
                <Link to="/" className="inline-flex items-center text-sm font-medium mb-8 hover:opacity-60 transition-opacity">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Link>

                <h1 className="font-family-arizona-flare-condensed font-[300] text-5xl md:text-6xl leading-[0.9] tracking-[-0.02em] uppercase mb-4">
                    Hire the best talent
                </h1>
                <p className="text-black/60 text-lg font-sans mb-8">
                    Connect with top-tier professionals ready to work.
                </p>

                <form className="space-y-4 bg-brand-beige p-8 rounded-2xl shadow-sm border border-black/5">
                    <div>
                        <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-black/40">Company Name</label>
                        <input type="text" className="w-full border border-black/10 rounded-lg p-3 focus:outline-none focus:border-black transition-colors bg-white" placeholder="Acme Inc." />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-black/40">Work Email</label>
                        <input type="email" className="w-full border border-black/10 rounded-lg p-3 focus:outline-none focus:border-black transition-colors bg-white" placeholder="hr@acme.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-black/40">Password</label>
                        <input type="password" className="w-full border border-black/10 rounded-lg p-3 focus:outline-none focus:border-black transition-colors bg-white" placeholder="••••••••" />
                    </div>

                    <button className="w-full bg-black text-white py-4 rounded-lg font-medium text-lg hover:bg-black/90 transition-opacity mt-4">
                        Get Started
                    </button>

                    <p className="text-center text-sm text-black/40 mt-6">
                        Already have an account? <a href="#" className="text-black underline">Log in</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default CompanySignup;
