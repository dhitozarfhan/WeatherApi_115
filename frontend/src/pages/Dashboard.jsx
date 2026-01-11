import React, { useState, useEffect } from 'react';
import { Cloud, LayoutDashboard, Key, Database, LogOut, RefreshCw, Send, MapPin, Wind, Droplets, Thermometer, Map as MapIcon } from 'lucide-react';
import api from '../services/api';
import MapComponent from '../components/MapComponent';

const Dashboard = () => {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
    const [apiKey, setApiKey] = useState(user.apiKey || '');
    const [weatherData, setWeatherData] = useState([]);
    const [stats, setStats] = useState({ usageToday: 0, limit: 1000, totalUsage: 0 });
    const [city, setCity] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/dashboard/stats');
            setStats(res.data);
        } catch (err) {
            console.error('Error fetching stats');
        }
    };

    const handleGenerateKey = async () => {
        try {
            const res = await api.post('/auth/generate-key');
            setApiKey(res.data.apiKey);
            const updatedUser = { ...user, apiKey: res.data.apiKey };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
        } catch (err) {
            alert('Error generating API key');
        }
    };

    const fetchWeather = async (e) => {
        if (e) e.preventDefault();
        if (!apiKey) return alert('Generate an API Key first!');
        setLoading(true);
        try {
            localStorage.setItem('apiKey', apiKey); // Temporary for API call
            const res = await api.get(`/weather/current?location=${city}`);
            setWeatherData(res.data);
            fetchStats(); // Refresh stats after call
        } catch (err) {
            alert('API Key invalid or rate limit exceeded');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/login';
    };

    return (
        <div className="flex h-screen bg-slate-50">
            {/* Sidebar */}
            <div className="w-64 bg-slate-900 text-white p-6 shadow-xl">
                <div className="flex items-center space-x-2 mb-10">
                    <Cloud className="text-weather-blue-400" />
                    <span className="font-bold text-lg">Weather Indo</span>
                </div>

                <nav className="space-y-2">
                    <NavItem active icon={<LayoutDashboard size={20} />} label="Overview" />
                    <NavItem icon={<Key size={20} />} label="API Keys" />
                    <NavItem link="/docs" icon={<Database size={20} />} label="Documentation" />
                </nav>

                <div className="absolute bottom-6 left-6 right-6">
                    <button onClick={handleLogout} className="flex items-center space-x-2 text-slate-400 hover:text-white transition">
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-10">
                <div className="max-w-6xl mx-auto">
                    <header className="flex justify-between items-center mb-10">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800">Developer Dashboard</h1>
                            <p className="text-slate-500">Welcome back, {user.username}!</p>
                        </div>
                        <div className="bg-white p-2 px-4 rounded-full shadow-sm border border-slate-200">
                            <span className="text-sm font-medium text-slate-600">Plan: <span className="text-weather-blue-600">Enterprise</span></span>
                        </div>
                    </header>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* API Key Panel */}
                        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold mb-6 flex items-center">
                                <Key className="mr-2 text-weather-blue-500" /> API Authentication
                            </h2>
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between mb-4">
                                <code className="text-weather-blue-700 font-mono text-lg break-all">
                                    {apiKey || 'No key generated yet'}
                                </code>
                                {apiKey && <button onClick={() => navigator.clipboard.writeText(apiKey)} className="text-slate-400 hover:text-slate-600 ml-4"><RefreshCw size={18} /></button>}
                            </div>
                            <p className="text-sm text-slate-500 mb-6 font-medium">Use this key in your HTTP header: <code className="bg-slate-100 p-1 px-2 rounded">x-api-key: YOUR_KEY</code></p>
                            <button
                                onClick={handleGenerateKey}
                                className="bg-weather-blue-600 hover:bg-weather-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                            >
                                {apiKey ? 'Regenerate API Key' : 'Generate New API Key'}
                            </button>
                        </div>

                        {/* Stats Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold mb-6">Usage Today</h2>
                            <div className="text-center">
                                <div className="text-5xl font-black text-slate-800 mb-2">{stats.usageToday}</div>
                                <div className="text-slate-500 font-medium">API Calls</div>
                                <div className="w-full bg-slate-100 h-2 rounded-full mt-6 overflow-hidden">
                                    <div
                                        className="bg-weather-blue-500 h-full transition-all duration-500"
                                        style={{ width: `${Math.min((stats.usageToday / stats.limit) * 100, 100)}%` }}
                                    />
                                </div>
                                <p className="text-xs text-slate-400 mt-2 text-left">
                                    {Math.round((stats.usageToday / stats.limit) * 100)}% of daily limit
                                </p>
                            </div>
                        </div>

                        {/* API Tester */}
                        <div className="lg:col-span-3 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold mb-6 flex items-center">
                                <Send className="mr-2 text-weather-blue-500" /> API Tester (Current Weather)
                            </h2>
                            <form onSubmit={fetchWeather} className="flex space-x-4 mb-8">
                                <div className="flex-1 relative">
                                    <MapPin className="absolute left-3 top-3 text-slate-400" size={20} />
                                    <input
                                        type="text"
                                        placeholder="Enter city (e.g. Jakarta)"
                                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-weather-blue-500 focus:border-transparent outline-none"
                                        value={city}
                                        onChange={(e) => setCity(e.target.value)}
                                    />
                                </div>
                                <button type="submit" disabled={loading} className="bg-slate-800 text-white px-8 py-2 rounded-lg font-semibold hover:bg-slate-900 transition flex items-center">
                                    {loading ? 'Working...' : 'Test Request'}
                                </button>
                            </form>

                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                {weatherData.map((d, i) => (
                                    <div key={i} className="bg-weather-blue-50 p-6 rounded-2xl border border-weather-blue-100">
                                        <div className="text-weather-blue-700 font-bold text-lg mb-1">{d.location}</div>
                                        <div className="text-slate-500 text-sm mb-4">{d.condition}</div>
                                        <div className="flex items-center space-x-6">
                                            <div className="flex items-center"><Thermometer size={16} className="mr-1 text-red-400" /> {d.temperature}°C</div>
                                            <div className="flex items-center"><Droplets size={16} className="mr-1 text-blue-400" /> {d.humidity}%</div>
                                        </div>
                                    </div>
                                ))}
                                {weatherData.length === 0 && !loading && (
                                    <div className="col-span-full border-2 border-dashed border-slate-100 rounded-2xl p-12 text-center text-slate-400">
                                        Your API response will appear here
                                    </div>
                                )}
                            </div>

                            {/* Map View */}
                            <div className="mt-8">
                                <h3 className="text-lg font-bold mb-4 flex items-center">
                                    <MapIcon className="mr-2 text-weather-blue-500" /> Interactive Weather Map
                                </h3>
                                <MapComponent data={weatherData} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const NavItem = ({ icon, label, link = "#", active = false }) => (
    <a href={link} className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${active ? 'bg-weather-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
        {icon}
        <span className="font-medium">{label}</span>
    </a>
);

export default Dashboard;
