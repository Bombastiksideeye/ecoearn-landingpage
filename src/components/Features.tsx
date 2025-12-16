import { Recycle, TrendingUp, ShieldCheck, Globe, Gift } from "lucide-react";

const features = [
    {
        icon: <Recycle className="w-6 h-6 text-white" />,
        title: "Easy Recycling",
        description: "Scan, drop off, and track your waste disposal in seconds. Recycling has never been this simple.",
        color: "bg-green-500",
    },
    {
        icon: <TrendingUp className="w-6 h-6 text-white" />,
        title: "Real Rewards",
        description: "Earn points for every waste you recycle and xchange points for cash.",
        color: "bg-blue-500",
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-white" />,
        title: "Smart Processing",
        description: "Our Smart Bins automatically verify your recyclables using AI sensors for instant rewards.",
        color: "bg-teal-500",
    },
    {
        icon: <Globe className="w-6 h-6 text-white" />,
        title: "Save the Planet",
        description: "Track your carbon footprint reduction. Visualize the difference you make every single day.",
        color: "bg-indigo-500",
    },
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-gray-50/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
                        Why choose <span className="text-green-600">EcoEarn</span>?
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        We've redesigned the waste management experience to be rewarding, transparent, and impactful.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-green-900/5 hover:-translate-y-2 transition-all duration-300 border border-gray-100 relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-${feature.color}/20 text-white`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
