"use client";

export function HowItWorks() {
    const steps = [
        {
            number: "01",
            title: "Download & Sign Up",
            description: "Get the app from our site and create your free account in seconds."
        },
        {
            number: "02",
            title: "Collect & Segregate",
            description: "Gather your recyclables like plastic bottle and tin can. Sort them for pickup."
        },
        {
            number: "03",
            title: "Schedule Pickup",
            description: "Use the app to find a nearby smart bins."
        },
        {
            number: "04",
            title: "Earn Rewards",
            description: "Get paid instantly in points or cash once your waste is verified."
        }
    ];

    return (
        <section id="how-it-works" className="py-32 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-8 leading-tight">
                            Recycling made <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-500">Simple & Rewarding</span>
                        </h2>
                        <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                            No more confusion. We guide you through every step of the process so you can focus on making an impact.
                        </p>

                        <div className="space-y-12 relative">
                            {/* Connecting Line */}
                            <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-gray-100 -z-10" />

                            {steps.map((step, idx) => (
                                <div key={idx} className="flex gap-8 group">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full border-4 border-white bg-green-50 text-green-600 font-bold flex items-center justify-center text-lg shadow-sm group-hover:bg-green-600 group-hover:text-white transition-all duration-300 ring-4 ring-gray-50">
                                        {step.number}
                                    </div>
                                    <div className="pt-1">
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">{step.title}</h3>
                                        <p className="text-gray-500 leading-relaxed">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative lg:h-[600px] flex items-center justify-center">
                        {/* Decorative Elements */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-green-50 to-teal-50 rounded-[3rem] -rotate-6 transform scale-95 opacity-60" />
                        <div className="absolute inset-0 bg-gradient-to-bl from-emerald-50 to-blue-50 rounded-[3rem] rotate-3 transform scale-95 opacity-60" />

                        <div className="relative w-full max-w-md bg-gray-900 rounded-[2.5rem] p-10 transform rotate-0 shadow-2xl overflow-hidden aspect-[4/5] flex flex-col items-center justify-center text-center ring-8 ring-white/30">
                            <div className="z-10">
                                <div className="inline-flex p-5 rounded-3xl bg-white/10 mb-8 backdrop-blur-md shadow-inner border border-white/10">
                                    <span className="text-5xl">🌱</span>
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-4">Start Today</h3>
                                <p className="text-white/60 mb-10 text-lg">Join thousands of others making a difference.</p>
                                <button className="bg-white text-green-900 px-10 py-4 rounded-full font-bold hover:bg-green-50 transition-colors shadow-lg shadow-white/10 hover:shadow-xl hover:-translate-y-1 transform duration-200" onClick={() => window.open('/app-release.apk', '_blank')}>
                                    Get Started Now
                                </button>
                            </div>

                            {/* Background Rings */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full animate-[spin_60s_linear_infinite]" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] border border-white/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/20 rounded-full" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
