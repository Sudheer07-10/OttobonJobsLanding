import React from 'react';
import { Instagram, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer id="contact" className="bg-black text-white px-6 pt-20 pb-10 overflow-hidden">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-32">
                    {/* Left Section */}
                    <div className="max-w-md">
                        <h3 className="text-xl font-medium mb-8">Hire Different ™</h3>

                        <div className="flex gap-2 mb-10 w-full max-w-sm">
                            <input
                                type="email"
                                placeholder="email@example.com"
                                className="bg-[#1A1A1A] border-none rounded-lg px-4 py-3 w-full text-white placeholder-gray-500 focus:ring-1 focus:ring-gray-700 outline-none"
                            />
                            <Link to="/candidate-signup" className="bg-white text-black px-6 py-3 rounded-lg font-bold text-sm hover:bg-gray-200 transition-colors whitespace-nowrap flex items-center justify-center">
                                Join for free
                            </Link>
                        </div>

                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Right Section - Links */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-10">
                        <div>
                            <h4 className="font-bold text-lg mb-6">Find Work</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><Link to="/candidate-signup" className="hover:text-white transition-colors">Explore Jobs</Link></li>
                                <li><Link to="/company-signup" className="hover:text-white transition-colors">Discover Companies</Link></li>
                                <li><a href="#move" className="hover:text-white transition-colors">Browse Collections</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-6">Find People</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="#about" className="hover:text-white transition-colors">Learn More</a></li>
                                <li><Link to="/candidate-signup" className="hover:text-white transition-colors">Sign up</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-6">Company</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="#about" className="hover:text-white transition-colors">About us</a></li>
                                <li><Link to="/candidate-signup" className="hover:text-white transition-colors">Careers</Link></li>
                                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Huge Branding Text */}
                <div className="w-full text-center border-b border-gray-900/50 pb-10 mb-10">
                    <h1 className="text-[14vw] leading-none font-medium tracking-tighter select-none mix-blend-difference opacity-90">
                        ottobon
                    </h1>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row gap-6 text-xs text-gray-500 font-medium">
                    <p>2026 ottobon Group. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white underline underline-offset-2">Terms of Service</a>
                        <a href="#" className="hover:text-white underline underline-offset-2">Privacy Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
