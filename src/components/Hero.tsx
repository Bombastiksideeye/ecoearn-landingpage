"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight, Smartphone, Recycle } from "lucide-react";
import { Button } from "./Button";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
            {/* Dynamic Background */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-green-200/60 to-teal-100/60 blur-[120px] animate-[pulse_4s_ease-in-out_infinite]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-emerald-100/50 to-green-50/50 blur-[100px]" />
                <div className="absolute top-[40%] left-[20%] w-[200px] h-[200px] rounded-full bg-yellow-100/40 blur-[80px]" />
            </div>

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex flex-col gap-8"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-green-100 shadow-sm px-4 py-1.5 text-sm font-semibold text-green-700 w-fit backdrop-blur-sm">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                            </span>
                            v1.0 is Live
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-gray-900">
                            Turn Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">Waste</span> Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">Wealth</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg">
                            EcoEarn rewards you for recycling. Track your impact, earn points, and contribute to a greener planet—all from your phone.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mt-2">
                            <Button size="lg" className="gap-2 group bg-green-600 hover:bg-green-700 text-white shadow-green-200 shadow-xl" onClick={() => window.open('/app-release.apk', '_blank')}>
                                <Download className="w-5 h-5 group-hover:animate-bounce" />
                                Download APK
                                <span className="text-xs opacity-70 font-normal ml-1">(v1.0)</span>
                            </Button>
                            {/* <Button variant="outline" size="lg" className="gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Button> */}
                        </div>

                        <div className="flex items-center gap-4 mt-8 pt-8 border-t border-gray-100">
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className={`w-12 h-12 rounded-full border-[3px] border-white flex items-center justify-center overflow-hidden text-[10px] font-bold text-white shadow-sm ring-1 ring-gray-100 bg-gradient-to-br from-green-400 to-emerald-600`}>
                                        U{i}
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm">
                                <span className="font-bold text-gray-900 text-lg">1,000+</span>
                                <span className="text-gray-500 block">Eco-warriors joined</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Hero Visual - Phone Mockup (CSS only) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                        className="relative flex justify-center lg:justify-end"
                    >
                        <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[3.5rem] border-[8px] border-gray-900 shadow-2xl animate-float overflow-hidden z-10 ring-1 ring-white/20">
                            {/* Screen Content */}
                            <div className="w-full h-full bg-white relative overflow-hidden flex flex-col">
                                {/* Status Bar */}
                                <div className="h-8 w-full bg-green-600 flex justify-between px-6 items-center shrink-0">
                                    <div className="text-[10px] text-white font-bold">9:41</div>
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                                        <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                                    </div>
                                </div>

                                {/* App App Bar */}
                                <div className="bg-green-600 p-6 pb-16 rounded-b-[2.5rem] shadow-lg shrink-0 relative z-10">
                                    <div className="flex justify-between items-center text-white mb-6">
                                        <div className="font-bold text-lg tracking-wide">EcoEarn</div>
                                        <div className="w-8 h-8 bg-white/20 rounded-full backdrop-blur-sm"></div>
                                    </div>
                                    <div className="text-green-50 text-sm font-medium">Total Balance</div>
                                    <div className="text-white text-4xl font-extrabold mt-1 tracking-tight">₱ 1,250.00</div>
                                </div>

                                {/* Dashboard Widgets */}
                                <div className="px-5 -mt-8 relative z-20">
                                    <div className="bg-white rounded-2xl p-5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] border border-gray-50 flex justify-between items-center mb-4">
                                        <div>
                                            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Recycled</div>
                                            <div className="text-2xl font-black text-gray-800">24.5 <span className="text-base font-medium text-gray-400">kg</span></div>
                                        </div>
                                        <div className="h-12 w-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shadow-inner">
                                            <Recycle size={24} />
                                        </div>
                                    </div>
                                </div>

                                {/* Recent Activity List */}
                                <div className="p-5 flex-1 overflow-hidden">
                                    <div className="text-sm font-bold text-gray-800 mb-4 flex justify-between items-end">
                                        <span>Recent Activity</span>
                                        <span className="text-xs text-green-600 font-normal">View All</span>
                                    </div>
                                    <div className="space-y-4">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-green-600">
                                                    <Recycle size={18} />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="text-sm font-bold text-gray-900">Plastic Bottles</div>
                                                    <div className="text-[10px] text-gray-500">Today, 2:30 PM</div>
                                                </div>
                                                <div className="text-sm font-bold text-green-600 bg-green-100 px-2 py-1 rounded-md">+ 50</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom Nav */}
                                <div className="shrink-0 h-20 bg-white border-t border-gray-50 flex justify-around items-center px-4">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className={`w-10 h-10 rounded-2xl ${i === 1 ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'text-gray-300 hover:bg-gray-50'} flex items-center justify-center transition-all duration-300`}>
                                            <div className={`w-5 h-5 ${i === 1 ? 'bg-current' : 'border-2 border-current'} rounded-md`}></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Backglow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[600px] bg-green-500/20 rounded-[4rem] blur-[60px] -z-10" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
