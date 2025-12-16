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
            description: "Gather your recyclables like plastic, paper, and metal. Sort them for pickup."
        },
        {
            number: "03",
            title: "Schedule Pickup",
            description: "Use the app to find a nearby collector or schedule a home pickup."
        },
        {
            number: "04",
            title: "Earn Rewards",
            description: "Get paid instantly in points or cash once your waste is verified."
        }
    ];

    return (
        <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-6">
                            Recycling made <br />
                            <span className="text-primary mt-2 inline-block">Simple & Rewarding</span>
                        </h2>
                        <p className="text-lg text-muted-foreground mb-12">
                            No more confusion. We guide you through every step of the process so you can focus on making an impact.
                        </p>

                        <div className="space-y-8">
                            {steps.map((step, idx) => (
                                <div key={idx} className="flex gap-6 group">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary/20 text-primary font-bold flex items-center justify-center text-lg group-hover:bg-primary group-hover:text-white transition-colors">
                                        {step.number}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                        <p className="text-muted-foreground">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        {/* Decorative Elements */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-green-50 to-blue-50 rounded-3xl -rotate-6 transform scale-95" />
                        <div className="relative bg-gray-900 rounded-3xl p-8 transform rotate-0 shadow-2xl overflow-hidden aspect-square flex items-center justify-center">
                            <div className="text-center">
                                <div className="inline-block p-4 rounded-full bg-white/10 mb-4 backdrop-blur-sm">
                                    <span className="text-4xl">🌱</span>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Start Today</h3>
                                <p className="text-white/60 mb-8">Join thousands of others.</p>
                                <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                                    Get Started
                                </button>
                            </div>

                            {/* Background Rings */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/10 rounded-full" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/20 rounded-full" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
