import React, { useState } from 'react';
import { Cloud, Search, Key, BarChart3, ChevronRight } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <header className="relative bg-gradient-to-br from-weather-blue-700 to-weather-blue-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Cloud className="absolute top-10 left-10 w-64 h-64 -rotate-12" />
                    <Cloud className="absolute bottom-10 right-10 w-48 h-48 rotate-12" />
                </div>

                <nav className="container mx-auto px-6 py-4 flex justify-between items-center relative z-10">
                    <div className="flex items-center space-x-2">
                        <Cloud className="w-8 h-8" />
                        <span className="text-xl font-bold tracking-tight">Weather Indonesia API</span>
                    </div>
                    <div className="flex space-x-6">
                        <a href="#features" className="hover:text-weather-blue-200 transition">Features</a>
                        <a href="#pricing" className="hover:text-weather-blue-200 transition">Pricing</a>
                        <a href="/login" className="bg-white text-weather-blue-800 px-5 py-2 rounded-full font-semibold hover:bg-weather-blue-50 transition">Get API Key</a>
                    </div>
                </nav>

                <div className="container mx-auto px-6 pt-20 pb-24 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                        Comprehensive Weather Data <br />
                        <span className="text-weather-blue-300">Across Indonesia</span>
                    </h1>
                    <p className="text-xl text-weather-blue-100 max-w-2xl mx-auto mb-10">
                        Real-time weather, forecasts, and historical data through a clean RESTful API designed for developers.
                    </p>
                    <div className="flex justify-center space-x-4">
                        <button className="bg-weather-blue-400 hover:bg-weather-blue-500 text-white px-8 py-3 rounded-lg font-bold flex items-center transition shadow-lg shadow-weather-blue-900/40">
                            Get Started Free <ChevronRight className="ml-2 w-5 h-5" />
                        </button>
                        <button onClick={() => window.location.href = '/docs'} className="bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-sm text-white px-8 py-3 rounded-lg font-bold transition">
                            View Documentation
                        </button>
                    </div>
                </div>
            </header>

            {/* Features Section */}
            <section id="features" className="py-24 container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">Why Choose Weather Indo?</h2>
                    <p className="text-slate-500">Built by developers, for developers.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: <Search className="w-8 h-8 text-weather-blue-500" />, title: "Hyper-local Data", desc: "Access data from over 500 weather stations spanning from Sabang to Merauke." },
                        { icon: <Key className="w-8 h-8 text-weather-blue-500" />, title: "Secure API Keys", desc: "Manage your keys with ease and monitor usage in real-time through our dashboard." },
                        { icon: <BarChart3 className="w-8 h-8 text-weather-blue-500" />, title: "Advanced Analytics", desc: "Detailed statistics on your API consumption and performance metrics." }
                    ].map((f, i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
                            <div className="bg-weather-blue-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                                {f.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="bg-slate-100 py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-800 mb-4">Simple, Transparent Pricing</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <PriceCard tier="Free" price="Rp 0" features={["1,000 calls/day", "Standard Support", "Current Weather Only"]} />
                        <PriceCard tier="Pro" price="Rp 250k" features={["50,000 calls/day", "Priority Support", "Forecast + History", "Alerts API"]} highlighted={true} />
                        <PriceCard tier="Enterprise" price="Contact Us" features={["Unlimited calls", "Dedicated Support", "SLA Guarantee", "Custom Endpoints"]} />
                    </div>
                </div>
            </section>

            <footer className="bg-slate-900 text-slate-400 py-12 text-center">
                <p>© 2024 Weather Indonesia API - Final University Project</p>
            </footer>
        </div>
    );
};

const PriceCard = ({ tier, price, features, highlighted = false }) => (
    <div className={`p-8 rounded-2xl flex flex-col ${highlighted ? 'bg-weather-blue-600 text-white shadow-xl scale-105 z-10' : 'bg-white border border-slate-200 text-slate-800'}`}>
        <h3 className="text-lg font-semibold mb-2">{tier}</h3>
        <div className="text-3xl font-bold mb-6">{price}<span className="text-sm font-normal opacity-70"> /month</span></div>
        <ul className="mb-8 space-y-4 flex-grow">
            {features.map((f, i) => (
                <li key={i} className="flex items-center">
                    <ChevronRight className={`w-4 h-4 mr-2 ${highlighted ? 'text-weather-blue-200' : 'text-weather-blue-500'}`} /> {f}
                </li>
            ))}
        </ul>
        <button className={`w-full py-3 rounded-lg font-bold transition ${highlighted ? 'bg-white text-weather-blue-700 hover:bg-weather-blue-50' : 'bg-slate-100 hover:bg-slate-200'}`}>
            Choose {tier}
        </button>
    </div>
);

export default LandingPage;
