import AboutImg from '../assets/Athish bgr.png'

export default function About() {
    const info = [
        {
            line: "I am Athish M , I am Currently Pursuing my 4th year of Bachelor's Degree in Computer Science Engineering in Hindusthan College of Engineering and Technology , Coimbatore."  
        },
        {
            line: "I am Familiar with the Programming Languages like HTML , CSS ,Javascript , React.js , Tailwind CSS , Bootstrap , Java , Python. and Databases like MySQL , MongoDB. And I also have an Interrest in Video Editing , Photo Editing , Logo designing."
        },
        {
            line: "I am a Proactive and goal-oriented fresher with strong time management and problem-solving skills. Known for reliability, adaptability, and a quick ability to learn new technologies. Dedicated to using these strengths for professional growth and contributing effectively towards the success."
        }
    ];

    return <section className='flex flex-col md:flex-row px-5 py-14 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364]' id='about'>
        <div className='md:w-5/12 pl-14 md:pl-40 pt-20 justify-center '>
            <img src={AboutImg} alt='' className='bg-slate-300 w-[300px] h-[380px] rounded-2xl hover:shadow-[0_0_30px_2px_rgba(0,255,255,0.6)] transition-all duration-300' />
        </div>
        <div className='w-auto md:w-2/3 grid grid-cols mx-auto items-center justify-center'>
            <div className='mt-10 ml-5 md:ml-0 flex flex-col items-center md:items-start justify-center text-left '>
                <h1 className='text-white text-6xl pb-2 font-bold text-primary-foreground border-[cyan] border-b-2 ml-10 mb-10 w-[300px]'>About <span className='text-cyan-300'>Me</span></h1>
                <div className='relative border-l-2 h-auto border-cyan-400'>
                    {info.map((item, index) => (
                        <div
                            key={index}
                            className='flex flex-col ml-10 mb-10 '>
                            <div className="absolute w-6 h-6 bg-cyan-400 rounded-full -left-3 border-2 border-white"></div>

                            <p className='text-white w-auto md:w-5/6' >{item.line}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section >
}
