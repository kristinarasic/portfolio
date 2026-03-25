import { useState, useEffect } from 'react';

export default function Projects() {
    const projects = [
        {
            id: 1,
            title: 'Reading tracker',
            description: 'A web application that allows users to track their reading habits, set goals, and discover new books.',
            images: ['/project1-1.jpg', '/project1-2.jpg', '/project1-3.jpg'],
            link: '#'
        },
        {
            id: 2,
            title: 'Gift helper',
            description: 'A web application that helps users find the perfect gifts for their loved ones.',
            images: ['/project2-1.jpg', '/project2-2.jpg', '/project2-3.jpg'],
            link: '#'
        },
        {
            id: 3,
            title: 'Project tracker (Hobby)',
            description: 'A web app that helps users track their projects.',
            images: ['/project3-1.jpg', '/project3-2.jpg', '/project3-3.jpg'],
            link: '#'
        }
    ];

    // one index per project
    const [activeIndexes, setActiveIndexes] = useState(
        projects.map(() => 0)
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndexes(prev =>
                prev.map((index, i) =>
                    (index + 1) % projects[i].images.length
                )
            );
        }, 3000); // change every 3s

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="projects" className="px-6 py-14 border-b border-white/10">
            <h2 className="text-4xl font-bold mb-4 text-center">Projects</h2>
            <p className="mb-12 text-center text-slate-300 max-w-2xl mx-auto">
                A few projects that showcase how I design, build and improve real web applications.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {projects.map((project, idx) => (
                    <div key={project.id} className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 shadow-xl backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                        <div className="relative w-full h-64 bg-slate-800">
                            <img
                                src={project.images[activeIndexes[idx]]}
                                alt={project.title}
                                className="w-full h-full object-cover transition-opacity duration-700"
                            />
                        </div>

                        <div className="p-4">
                            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                            <p className="text-slate-300 text-sm mb-4">{project.description}</p>
                            <a href={project.link} className="text-purple-300 hover:text-purple-200 hover:underline">
                                View Project →
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}