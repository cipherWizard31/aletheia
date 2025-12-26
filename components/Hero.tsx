import React from "react";
import Link from "next/link";

const Hero: React.FC = () => {
  return (
    <section>
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-800 md:text-6xl">
          Welcome to Aletheia
        </h1>
        <p className="mt-4 text-gray-600 md:text-lg">
          Discover bible verses like never before with section-based
          classification and advanced search features.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/verses"></Link>
          <Link href="/get-started">
            <Link
              href={"/verses"}
              className="inline-block bg-black text-white text-sm font-medium py-2 px-4 rounded hover:bg-gray-800 transition-colors"
            >
              Get Started
            </Link>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
