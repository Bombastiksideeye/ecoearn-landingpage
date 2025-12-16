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
        description: "Earn points for every kilogram of waste you recycle. Exchange points for cash, vouchers, or goods.",
        color: "bg-blue-500",
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-white" />,
        title: "verified Impact",
        description: "See exactly where your waste goes. We ensure transparent processing with certified partners.",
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
        <section id="features" className="py-24 bg-gray-50/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
                        Why choose <span className="text-primary">EcoEarn</span>?
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        We've redesigned the waste management experience to be rewarding, transparent, and impactful.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
                        >
                            <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-${feature.color}/20`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
