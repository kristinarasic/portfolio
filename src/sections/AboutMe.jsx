import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const backendSkills = [
    { name: "Node.js", value: 70 },
    { name: "Spring Boot", value: 50 },
    { name: "MongoDB", value: 60 },
    { name: "SQL", value: 65 },
];

const frontendSkills = [
    { name: "HTML", value: 90 },
    { name: "CSS/Tailwind", value: 75 },
    { name: "React", value: 60 },
];

const otherSkills = [
    { name: "English", value: 80 },
    { name: "Linux", value: 60 },
    { name: "Git", value: 70 },
];

export default function AboutMe() {
    const chartTooltipStyle = {
        backgroundColor: "#170a2a",
        border: "1px solid rgba(196, 181, 253, 0.35)",
        borderRadius: "0.6rem",
        color: "#f8fafc",
    };

    return (
        <section id="about" className="min-h-screen px-8 py-14 text-white border-b border-white/10">
            <div className="max-w-6xl mx-auto space-y-10">

                {/* About me paragraph */}
                <div className="space-y-4">
                    <h2 className="text-4xl font-bold">About Me</h2>
                    <p className="text-lg text-slate-200 leading-relaxed">
                        I am a junior developer with a passion for creating efficient and user-friendly applications.
                        I enjoy backend development, working with Node.js and databases, but also exploring frontend frameworks
                        like React and styling with Tailwind. I am always learning and looking to improve my skillset.
                    </p>

                    {/* Resume link */}
                    <a
                        href="#"
                        className="text-purple-300 hover:text-purple-100 underline font-medium"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View My Resume
                    </a>
                </div>

                {/* Charts */}
                <div className="flex flex-wrap justify-between gap-y-12">

                    {/* Backend */}
                    <div className="w-full md:w-[32%] rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                        <h3 className="text-2xl font-semibold mb-2">Backend</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={backendSkills} layout="horizontal" margin={{ bottom: 50 }}>
                                <XAxis dataKey="name" interval={0} angle={-20} textAnchor="end" stroke="#cbd5e1" />
                                <YAxis type="number" domain={[0, 100]} stroke="#cbd5e1" />
                                <Tooltip cursor={false} contentStyle={chartTooltipStyle} />
                                <Bar dataKey="value" fill="#a78bfa" isAnimationActive animationDuration={1200} radius={[8, 8, 0, 0]} activeBar={false} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Frontend */}
                    <div className="w-full md:w-[32%] rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                        <h3 className="text-2xl font-semibold mb-2">Frontend</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={frontendSkills} layout="horizontal" margin={{ bottom: 50 }}>
                                <XAxis dataKey="name" interval={0} angle={-20} textAnchor="end" stroke="#cbd5e1" />
                                <YAxis type="number" domain={[0, 100]} stroke="#cbd5e1" />
                                <Tooltip cursor={false} contentStyle={chartTooltipStyle} />
                                <Bar dataKey="value" fill="#34d399" isAnimationActive animationDuration={1200} radius={[8, 8, 0, 0]} activeBar={false} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Other Skills */}
                    <div className="w-full md:w-[32%] rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                        <h3 className="text-2xl font-semibold mb-2">Other Skills</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={otherSkills} layout="horizontal" margin={{ bottom: 50 }}>
                                <XAxis dataKey="name" interval={0} angle={-20} textAnchor="end" stroke="#cbd5e1" />
                                <YAxis type="number" domain={[0, 100]} stroke="#cbd5e1" />
                                <Tooltip cursor={false} contentStyle={chartTooltipStyle} />
                                <Bar dataKey="value" fill="#fbbf24" isAnimationActive animationDuration={1200} radius={[8, 8, 0, 0]} activeBar={false} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                </div>
            </div>
        </section>
    );
}