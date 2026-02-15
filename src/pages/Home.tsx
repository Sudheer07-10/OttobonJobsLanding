import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import TrendingJobs from '../components/TrendingJobs';
import TopCompanies from '../components/TopCompanies';
import Culture from '../components/Culture';
import Collections from '../components/Collections';
import HowItWorks from '../components/HowItWorks';
import FAQ from '../components/FAQ';
import JobShop from '../components/JobShop';

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <Features />
            <TrendingJobs />
            <TopCompanies />
            <Culture />
            <Collections />
            <HowItWorks />
            <FAQ />
            <JobShop />
        </>
    );
};

export default Home;
