import React, { useState } from 'react';
import { Cloud, ArrowRight } from 'lucide-react';
import api from '../services/api';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', { username, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            window.location.href = '/dashboard';
        } catch (err) {
            alert('Login failed: ' + (err.response?.data?.error || 'Unknown error'));
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-6">
            <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md border border-slate-200">
                <div className="flex flex-col items-center mb-10">
                    <div className="bg-weather-blue-600 p-3 rounded-2xl mb-4">
                        <Cloud className="text-white w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Sign in to Dashboard</h2>
                    <p className="text-slate-500">Manage your Open API keys</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Username</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-weather-blue-500 outline-none"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-weather-blue-500 outline-none"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button className="w-full bg-weather-blue-600 hover:bg-weather-blue-700 text-white py-4 rounded-xl font-bold flex items-center justify-center transition shadow-lg shadow-weather-blue-200">
                        Sign In <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                </form>

                <p className="mt-8 text-center text-slate-500">
                    New developer? <a href="/register" className="text-weather-blue-600 font-bold hover:underline">Register account</a>
                </p>
            </div>
        </div>
    );
};

export default Login;
