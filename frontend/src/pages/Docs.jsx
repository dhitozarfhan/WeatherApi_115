import React, { useState } from 'react';
import { FileCode, Globe, Shield, Zap, ChevronRight, Copy, ChevronDown } from 'lucide-react';

const ApiDocumentation = () => {
    const [expanded, setExpanded] = useState('get_current');

    return (
        <div className="min-h-screen bg-slate-50 py-12">
            <div className="container mx-auto px-6 max-w-4xl">
                <header className="mb-12">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">API Documentation</h1>
                    <p className="text-slate-600">Panduan lengkap integrasi Weather Indonesia Open API.</p>
                </header>

                <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8 overflow-hidden">
                    <h2 className="text-2xl font-bold mb-6 flex items-center text-slate-800">
                        <Shield className="mr-3 text-weather-blue-500" /> Authentication
                    </h2>
                    <div className="bg-weather-blue-50/50 border border-weather-blue-100 p-6 rounded-xl mb-6">
                        <p className="text-slate-700 leading-relaxed mb-4">
                            Semua request ke API memerlukan validasi menggunakan <strong>API Key</strong>.
                            Gunakan kunci yang Anda dapatkan di <a href="/dashboard" className="text-weather-blue-600 font-bold hover:underline">Dashboard</a>.
                        </p>
                        <div className="flex items-center space-x-2 text-sm text-slate-500">
                            <span className="bg-white px-2 py-1 rounded border border-slate-200 font-mono">Header Name:</span>
                            <code className="bg-slate-800 text-weather-blue-300 px-3 py-1 rounded font-mono font-bold">x-api-key</code>
                        </div>
                    </div>
                    <div className="bg-slate-900 rounded-xl p-5 relative group">
                        <code className="text-weather-blue-300 font-mono text-sm leading-relaxed">
                            curl -X GET "http://localhost:5000/api/weather/current" \<br />
                            &nbsp;&nbsp;&nbsp;&nbsp;-H "x-api-key: your_api_key_here"
                        </code>
                        <button className="absolute top-4 right-4 text-slate-500 hover:text-white transition opacity-0 group-hover:opacity-100"><Copy size={16} /></button>
                    </div>
                </section>

                <section className="bg-white rounded-2xl shadow-sm border border-slate-200 mb-8 overflow-hidden">
                    <div className="p-8 border-b border-slate-100">
                        <h2 className="text-2xl font-bold flex items-center text-slate-800">
                            <Globe className="mr-3 text-weather-blue-500" /> API Endpoints
                        </h2>
                        <p className="text-slate-500 mt-2">Daftar layanan data cuaca yang tersedia.</p>
                    </div>

                    <div className="divide-y divide-slate-100">
                        {/* GET CURRENT WEATHER */}
                        <div className={`transition-all ${expanded === 'get_current' ? 'bg-slate-50/50' : ''}`}>
                            <button
                                onClick={() => setExpanded(expanded === 'get_current' ? null : 'get_current')}
                                className="w-full text-left p-6 flex items-center justify-between hover:bg-slate-50 transition"
                            >
                                <div className="flex items-center space-x-4">
                                    <span className="bg-green-100 text-green-700 w-16 text-center py-1.5 rounded text-xs font-black font-mono">GET</span>
                                    <span className="font-mono text-slate-700 font-bold text-lg">/weather/current</span>
                                </div>
                                <ChevronDown className={`text-slate-400 transition-transform ${expanded === 'get_current' ? 'rotate-180' : ''}`} />
                            </button>

                            {expanded === 'get_current' && (
                                <div className="px-6 pb-8 animate-in slide-in-from-top-2 duration-200">
                                    <p className="text-slate-600 mb-6">Mendapatkan data cuaca terkini untuk semua lokasi atau spesifik berdasarkan filter.</p>

                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Query Parameters</h4>
                                    <div className="bg-white border border-slate-100 rounded-xl overflow-hidden mb-6">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-slate-50 text-slate-500">
                                                <tr>
                                                    <th className="px-4 py-3 font-semibold">Name</th>
                                                    <th className="px-4 py-3 font-semibold">Type</th>
                                                    <th className="px-4 py-3 font-semibold">Description</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                <tr>
                                                    <td className="px-4 py-3 font-mono text-weather-blue-600 font-bold">location</td>
                                                    <td className="px-4 py-3 text-slate-400 italic">string</td>
                                                    <td className="px-4 py-3 text-slate-600">Pencarian berdasarkan nama kota (contoh: Jakarta)</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>

                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Response Example</h4>
                                    <div className="bg-slate-900 rounded-xl p-5 overflow-x-auto text-sm">
                                        <pre className="text-weather-blue-100 font-mono">
                                            {`[
  {
    "location": "Jakarta",
    "temperature": 32,
    "condition": "Sunny",
    "humidity": 65,
    "windSpeed": 12.5,
    "date": "2024-03-20"
  }
]`}
                                        </pre>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* SEED DATA (Admin Example) */}
                        <div className={`transition-all ${expanded === 'post_seed' ? 'bg-slate-50/50' : ''}`}>
                            <button
                                onClick={() => setExpanded(expanded === 'post_seed' ? null : 'post_seed')}
                                className="w-full text-left p-6 flex items-center justify-between hover:bg-slate-50 transition"
                            >
                                <div className="flex items-center space-x-4">
                                    <span className="bg-blue-100 text-blue-700 w-16 text-center py-1.5 rounded text-xs font-black font-mono">POST</span>
                                    <span className="font-mono text-slate-700 font-bold text-lg">/admin/seed</span>
                                </div>
                                <ChevronDown className={`text-slate-400 transition-transform ${expanded === 'post_seed' ? 'rotate-180' : ''}`} />
                            </button>

                            {expanded === 'post_seed' && (
                                <div className="px-6 pb-8">
                                    <p className="text-slate-600">Hanya untuk kebutuhan demonstrasi/testing untuk mengisi database dengan data dummy.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <div className="bg-weather-blue-600 rounded-2xl p-8 text-center text-white shadow-xl shadow-weather-blue-200">
                    <h3 className="text-2xl font-bold mb-3">Ingin Menguji Secara Langsung?</h3>
                    <p className="text-weather-blue-100 mb-8 max-w-lg mx-auto">
                        Gunakan <strong>Swagger UI</strong> interaktif kami untuk mencoba endpoint tanpa menulis kode.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4">
                        <button
                            onClick={() => window.open('http://localhost:5000/docs-api', '_blank')}
                            className="bg-white text-weather-blue-700 px-8 py-3 rounded-xl font-bold hover:bg-weather-blue-50 transition flex items-center justify-center"
                        >
                            Buka Interactive Swagger <ChevronRight className="ml-2 w-5 h-5" />
                        </button>
                        <a href="/dashboard" className="bg-weather-blue-800/30 border border-white/20 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition">
                            Kembali ke Dashboard
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApiDocumentation;
