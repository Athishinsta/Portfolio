//import { FaGitAlt , FaHtml5 , FaCss3 , FaGithub } from "react-icons/fa";
//import { FaReact , FaBootstrap , FaNodeJs , FaDatabase } from "react-icons/fa";
import Logo1 from '../assets/html logo.png';
import Logo2 from '../assets/css logo.png';
import Logo3 from '../assets/javascript logo.png';
import Logo4 from '../assets/typescript logo.png';
import Logo5 from '../assets/react logo.png';
import Logo6 from '../assets/tailwind logo.png';
import Logo7 from '../assets/bootstrap logo.png';
import Logo8 from '../assets/node logo.png';
import Logo9 from '../assets/java logo.png';
import Logo10 from '../assets/github logo.png';
import Logo11 from '../assets/mysql logo.png';
import Logo12 from '../assets/mongodb logo.png';

export default function skills() {

    const config = {
        Skill: [
            {
                name: "HTML",
                color: Logo1,
            },
            {
                name: "CSS",
                color: Logo2,
            },

            {
                name: "JavaScript",
                color: Logo3,
            },
            {
                name: "TypeScript",
                color: Logo4,
            },
                        {
                name: "React",
                color: Logo5,
            },
                        {
                name: "Tailwind CSS",
                color: Logo6,
            },
            {
                name: "Bootstrap",
                color: Logo7,
            },

            {
                name: "Node.js",
                color: Logo8,
            },
            {
                name: "Java",
                color: Logo9,
            },
            {
                name: "Github",
                color: Logo10,
            },
            {
                name: "MySQL",
                color: Logo11,
            },
            {
                name: "MongoDB",
                color: Logo12,
            }
        ]
    }

    return <section className='py-12 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364]' id='skills'>
        <div className='items-center justify-center py-10 flex flex-col'>
            <h1 className='text-white text-6xl pb-3 font-bold text-primary-foreground border-[cyan] border-b-2 mb-6 w-[270px]'>My Skills</h1>
            <p className='text-primary-foreground text-white menu1 text-center opacity-85'>These are the Technologies and Tools I worked with...</p>
        </div>
        <div className='grid grid-cols-2 md:grid-cols-6 gap-9 px-16 md:px-20 py-7 md:py-10'>
            {config.Skill.map((Skill, index) => (
                <div
                    key={index}
                    className='py-4 rounded-lg border border-cyan-300 shadow-xl  bg-white/40 hover:scale-105 hover:shadow-[0_0_30px_2px_rgba(0,255,255,0.6)] transition-all duration-500 text-center'
                >
                    <img src={Skill.color} alt='' className='w-18 h-16 mx-auto mb-4 text-center'/>
                    <h2 className=' text-[15px] md:text-xl text-white font-semibold mb-1'>{Skill.name}</h2>
                </div>
            ))}
        </div>
    </section>
}