import { Leaf, Github, Twitter, Instagram } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary text-white p-2 rounded-full">
                            <Leaf size={20} fill="currentColor" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">EcoEarn</span>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-400">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-white transition-colors">Support</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></Link>
                        <Link href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></Link>
                        <Link href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></Link>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} EcoEarn. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
