"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { Button } from "./Button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300",
                isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="bg-primary text-white p-2 rounded-full">
                        <Leaf size={24} fill="currentColor" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-primary">
                        EcoEarn
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">
                        Features
                    </Link>
                    <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">
                        How it Works
                    </Link>
                    <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">
                        About
                    </Link>
                </nav>

                {/* <div className="flex items-center gap-4">
                    <Button variant="primary" size="sm" onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}>
                        Download App
                    </Button>
                </div> */}
            </div>
        </header>
    );
}
