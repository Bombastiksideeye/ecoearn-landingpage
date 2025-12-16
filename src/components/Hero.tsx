"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight, Smartphone, Recycle } from "lucide-react";
import { Button } from "./Button";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-100/50 via-transparent to-transparent" />

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col gap-6"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-primary w-fit">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            v1.0 is Live
                        </div>

                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-gray-900">
                            Turn Your <span className="text-primary">Waste</span> Into <span className="text-primary">Wealth</span>
                        </h1>

                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
                            EcoEarn rewards you for recycling. Track your impact, earn points, and contribute to a greener planet—all from your phone.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mt-4">
                            <Button size="lg" className="gap-2 group" onClick={() => window.open('https://github.com/Bombastiksideeye/ecoearn/releases/latest/download/app-release.apk', '_blank')}>
                                <Download className="w-5 h-5 group-hover:animate-bounce" />
                                Download APK
                                <span className="text-xs opacity-70 font-normal ml-1">(v1.0)</span>
                            </Button>
                            <Button variant="outline" size="lg" className="gap-2">
                                Learn More <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>

                        <div className="flex items-center gap-4 mt-8">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center overflow-hidden text-[10px] font-bold text-white bg-green-600`}>
                                        U{i}
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm">
                                <span className="font-bold text-gray-900">1,000+</span>
                                <span className="text-muted-foreground block">Eco-warriors joined</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Hero Visual - Phone Mockup (CSS only) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative flex justify-center lg:justify-end"
                    >
                        <div className="relative w-[280px] h-[580px] bg-gray-900 rounded-[3rem] border-8 border-gray-900 shadow-2xl animate-float overflow-hidden z-10">
                            {/* Screen Content */}
                            <div className="w-full h-full bg-white relative overflow-hidden">
                                {/* Status Bar */}
                                <div className="h-6 w-full bg-primary flex justify-between px-4 items-center">
                                    <div className="text-[10px] text-white font-bold">9:41</div>
                                    <div className="flex gap-1">
                                        <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                                        <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                                    </div>
                                </div>

                                {/* App App Bar */}
                                <div className="bg-primary p-6 pb-12 rounded-b-[2rem] shadow-sm">
                                    <div className="flex justify-between items-center text-white mb-4">
                                        <div className="font-bold text-lg">EcoEarn</div>
                                        <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                                    </div>
                                    <div className="text-white/80 text-sm">Total Balance</div>
                                    <div className="text-white text-3xl font-bold mt-1">₱ 1,250.00</div>
                                </div>

                                {/* Dashboard Widgets */}
                                <div className="px-4 -mt-6">
                                    <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 flex justify-between items-center">
                                        <div>
                                            <div className="text-xs text-gray-500 font-bold uppercase">Recycled</div>
                                            <div className="text-xl font-bold text-gray-800">24.5 kg</div>
                                        </div>
                                        <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-primary">
                                            <Recycle size={20} />
                                        </div>
                                    </div>
                                </div>

                                {/* Recent Activity List */}
                                <div className="p-4 mt-2">
                                    <div className="text-sm font-bold text-gray-800 mb-3">Recent Activity</div>
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex items-center gap-3 mb-4 last:mb-0">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                                                <Recycle size={16} className="text-gray-600" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-sm font-medium text-gray-900">Plastic Bottles</div>
                                                <div className="text-xs text-gray-500">Today, 2:30 PM</div>
                                            </div>
                                            <div className="text-sm font-bold text-primary">+ 50 pts</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Bottom Nav */}
                                <div className="absolute bottom-0 w-full h-16 bg-white border-t border-gray-100 flex justify-around items-center px-2">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className={`w-8 h-8 rounded-lg ${i === 1 ? 'bg-primary/10 text-primary' : 'text-gray-400'} flex items-center justify-center`}>
                                            <div className="w-4 h-4 bg-current rounded-sm"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Background blobs */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/20 rounded-full blur-[100px] -z-10" />
                        <div className="absolute top-1/4 right-0 w-[200px] h-[200px] bg-blue-400/20 rounded-full blur-[80px] -z-10" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
