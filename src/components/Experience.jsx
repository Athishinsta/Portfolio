import ExpImg from '../assets/experience2.png'

export default function Experience() {
    const timeline = [
        {
            role: "Python Full Stack Internship Training",
            company: "Live Stream Technologies",
            duration: "8 Jul 20204 - 26 Jul 2024",
            description: "Developed full-stack web applications using Python, HTML, CSS, and JavaScript. Managed backend logic and database operations with Python and MySQL.",
        },
        {
            role: "Full Stack Web Development Intern",
            company: "Unified Mentor",
            duration: "Feb 2025 – Mar 2025",
            description: "Developed responsive web applications using HTML, CSS, React.js, Tailwind CSS, and Node.js. Integrated backend functionality with frontend components for dynamic web solutions.",
        }
    ];

    return (
        <section className=" flex flex-col px-6 py-20 items-center justify-center bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] text-white" id='experience'>

            <h2 className=" text-6xl font-bold pb-2 mb-14 border-b-2 border-cyan-400 w-[317px] ">
                Experience
            </h2>
            <div className='flex flex-row items-center w-4/5 justify-evenly ml-2 md:ml-20'>
                <div className=' hidden md:block mx-5' >
                    <p><img src={ExpImg} alt='' className='w-[300px] h-[250px] p-3 border border-cyan-300 bg-white/15 rounded-3xl shadow-2xl hover:shadow-[0_0_30px_2px_rgba(0,255,255,0.6)] transition-all duration-300 '/></p>
                    <h3 className='text-5xl font-bold pt-8'>My Internship <br/><span className='text-cyan-300'>Experience</span></h3>
                </div>
                <div className='w-auto md:w-2/5 grid grid-cols mx-auto items-center justify-center'>
                    <div className="relative border-l-2 border-cyan-400">
                        {timeline.map((item, index) => (
                            <div
                                key={index}
                                className="mb-10 ml-10">
                                <div className="absolute w-6 h-6 bg-cyan-400 rounded-full -left-3 border-2 border-white"></div>

                                <h3 className="text-3xl pb-5 font-bold">{item.role}</h3>
                                <p className="text-cyan-300 text-base pb-1 font-medium">{item.company}</p>
                                <p className="text-sm opacity-70">{item.duration}</p>

                                <p className="mt-2 w-auto opacity-90">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
}
