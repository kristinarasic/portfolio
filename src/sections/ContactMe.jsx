export default function ContactMe() {
    return (
        <section id="contact" className="w-full py-14 px-6 md:px-20 text-white">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12">
                <div className="flex flex-col items-start gap-6 md:w-1/3">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">Contact Me</h2>
                    <p className="text-slate-300 leading-relaxed">
                        Junior developer looking for my first internship or job.
                        Excited to learn, grow, and collaborate!
                    </p>

                    <div className="flex gap-4 mt-4">
                        <a
                            href="https://linkedin.com/in/yourprofile"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-blue-500 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.29c-.97 0-1.75-.79-1.75-1.76s.78-1.75 1.75-1.75c.97 0 1.75.78 1.75 1.75s-.78 1.76-1.75 1.76zm13.5 10.29h-3v-4.5c0-1.07-.02-2.45-1.49-2.45-1.49 0-1.72 1.16-1.72 2.36v4.59h-3v-9h2.88v1.23h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.59v5.74z" />
                            </svg>
                        </a>
                        <a
                            href="https://github.com/yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gray-400 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                <path d="M12 .5c-6.62 0-12 5.38-12 12 0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.16c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.1-.75.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.32 3.52 1.01.11-.79.42-1.32.76-1.62-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.23.96-.27 1.99-.41 3.01-.42 1.02.01 2.05.15 3.01.42 2.28-1.55 3.29-1.23 3.29-1.23.66 1.64.24 2.86.12 3.16.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58 4.77-1.59 8.21-6.09 8.21-11.39 0-6.62-5.38-12-12-12z" />
                            </svg>
                        </a>
                    </div>

                    {/* Display email for copy */}
                    <p className="mt-6 text-gray-400 break-all">
                        Email: <span className="font-medium text-white">kristina.rasic004@gmail.com</span>
                    </p>
                </div>
                <form className="flex-1 bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl backdrop-blur-sm flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Your Name"
                        className="p-3 rounded-md bg-slate-900/60 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                        className="p-3 rounded-md bg-slate-900/60 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <textarea
                        placeholder="Your Message"
                        rows={5}
                        className="p-3 rounded-md bg-slate-900/60 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    ></textarea>
                    <button
                        type="submit"
                        className="mt-2 bg-purple-600 hover:bg-purple-500 text-white font-medium py-3 rounded-lg transition-colors"
                    >
                        Send Message
                    </button>
                </form>

            </div>
        </section>
    );
}