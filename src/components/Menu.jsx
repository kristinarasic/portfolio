import React from "react";


function Menu() {
    return (
        <nav className="fixed top-0 w-full bg-deep-purple/70 backdrop-blur-xl z-50 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="text-white font-bold text-xl tracking-wide">
                    Kristina
                </div>
                <div className="flex space-x-6">
                    <a href="#hero" className="text-white/90 hover:text-purple-300 transition-colors duration-200">Home</a>
                    <a href="#about" className="text-white/90 hover:text-purple-300 transition-colors duration-200">About</a>
                    <a href="#projects" className="text-white/90 hover:text-purple-300 transition-colors duration-200">Projects</a>
                    <a href="#contact" className="text-white/90 hover:text-purple-300 transition-colors duration-200">Contact</a>
                </div>
            </div>
        </nav>
    )
}

export default Menu