import React from "react";
import Menu from "../components/Menu";
import { FaLaptop } from "react-icons/fa";
import avatar from "../images/avatar.jpg";


function Hero() {
    return (
        <div id="hero" className="min-h-screen border-b border-white/10 text-white">
            <Menu />
            <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-center h-[calc(100vh-4rem)]">

                <div className="md:w-1/2 space-y-6 md:space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold">
                        👋 Hi, I'm <br></br><span className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 bg-clip-text text-transparent mt-2 md:mt-4">Kristina Rasic</span>
                    </h2>

                    <h3 className="flex items-center text-purple-400 text-2xl md:text-3xl font-semibold">
                        <FaLaptop className="mr-2" /> Software Developer
                    </h3>

                    <p className="text-lg md:text-xl max-w-xl text-slate-200 leading-relaxed">
                        I am a junior web developer who is passionate about creating efficient and user-friendly web applications.
                    </p>
                    <div>
                        <a
                            href="#projects"
                            className="inline-flex items-center rounded-full border border-purple-400/40 bg-purple-500/20 px-6 py-3 font-medium text-purple-100 transition hover:bg-purple-500/30"
                        >
                            See my work
                        </a>
                    </div>
                </div>

                {/* Right Side: Image */}
                <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
                    <img
                        src={avatar}
                        alt="Kristina Rasic"
                        className="w-64 md:w-96 rounded-2xl shadow-2xl border border-purple-300/40"
                    />
                </div>
            </div>
        </div>
    );
}

export default Hero