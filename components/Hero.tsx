import React from 'react';
import { Button } from "@/components/ui/button";
import Link from 'next/link';

const Hero: React.FC = () => {
    return (
        <section >
            <div className="container mx-auto px-6 py-16 text-center">
                <h1 className="text-4xl font-bold text-gray-800 md:text-6xl">
                    Welcome to Aletheia 
                </h1>
                <p className="mt-4 text-gray-600 md:text-lg">
                    Discover bible verses like never before with section based classification and advanced search features.
                </p>
                <div className="mt-6">
                    <Link href="/verses">
                    <Button variant="default" className="bg-blue-600 hover:bg-blue-700">
                        Get Started
                    </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
