import WebsiteImg1 from '../assets/skillexchange.png';
import WebsiteImg2 from '../assets/expense-tracker.png';
import WebsiteImg3 from '../assets/e-commerce.png';
import WebsiteImg4 from '../assets/portfolio.png';
import { FaArrowRight , FaGithub } from "react-icons/fa";

export default function Projects() {

    const config = {
        projects: [
            {
                image: WebsiteImg1,
                description: "SkillExchange is a web-based platform that allows users to share their skills, explore skills, and connect with people who are interested in learning or exchanging skills.",
                name: "SkillExchange Website",
                tech: ['HTML5', 'CSS3', 'Javascript', 'Bootstrap', 'Java', 'Java-servlets', 'Apache Tomcat-9', 'JDBC', 'REST API', 'MySQL'],
                link: 'https://github.com/Athishinsta/SkillExchange.git'
            },
            {
                image: WebsiteImg2,
                description: "A web-based expense tracking application with category management, search, and filtering.",
                name: "Expense Tracker Website",
                tech: ['HTML5', 'CSS3', 'Javascript', 'Bootstrap', 'Java', 'Spring Boot', 'Apache Tomcat-9', 'JPA', 'REST API', 'MySQL'],
                link: 'https://github.com/Athishinsta/Expense-Tracker.git'
            },
            {
                image: WebsiteImg3,
                description: "Basic E-commerce Website for online shopping experience, Built with MERN Stack.",
                name: "E-commerce Website",
                tech: ['React', 'Tailwindcss', 'REST API', 'Node.JS', 'MongoDB'],
                link: 'https://github.com/Athishinsta/E-commerce.git'
            },
            {
                image: WebsiteImg4,
                description: "Portfolio Website , showcasing my skills and projects.",
                name: "Portfolio Website",
                tech: ['React', 'Tailwindcss', 'REST API', 'Node.JS'],
                link: 'https://github.com/Athishinsta/Portfolio.git'
            },

        ]
    }

    return <section className="flex flex-col px-5 py-20 justify-center bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364]" id='projects'>
        <div className="flex flex-col items-center justify-center ">
            <h1 className="text-white text-6xl pb-3 mb-6 font-bold text-primary-foreground border-[cyan] border-b-2 w-[350px]">My   Projects</h1>
        </div>
        <div className='w-full'>
            <div className="flex flex-col pb-2 md:pb-8 opacity-70">
                <p className="text-center text-white menu1">These are my Projects. I have built these with React.js , MERN and Tailwind CSS , Check them Out.</p>
            </div>
        </div>
        <div className="w-full text-white" >
            <div className='grid grid-cols-1 md:grid-cols-3 gap-20 px-8 md:px-20 py-10'>

                {config.projects.map((project) => (
                    <div className='relative w-full h-full border border-cyan-300 bg-white/15 rounded-lg shadow-xl hover:scale-[1.03] hover:shadow-[0_0_30px_2px_rgba(0,255,255,0.6)] transition-all duration-500'>
                        <img className='w-full h-[200px] p-4 object-cover' src={project.image} alt='' />
                        <div className='font-bold text-xl pt-2 text-primary-foreground'>
                            <p className='text-balance px-4'><span className='bg-gradient-to-r from-cyan-200 to-cyan-300 bg-clip-text text-transparent'>{project.name}</span></p>
                        </div>
                        <div className='font-medium menu1 py-2 text-primary-foreground'>
                            <p className=' text-white px-4 pt-4'>{project.description}</p>
                        </div>
                        <div className='grid grid-cols-3'>
                            {project.tech.map((techitem, index) => (
                                <div 
                                key={index}
                                className='font-medium menu px-4 pt-4 text-primary-foreground'>
                                    <p className=' text-white bg-white/15 text-xs text-center border-2 border-cyan-500 shadow-xl button3'>{techitem}</p>
                                </div>
                            ))}
                        </div>
                        <div className='font-medium py-5 text-primary-foreground'>
                            <p className='px-4 pt-3 text-xs '>
                                <a className='button1 border border-cyan-300 w-3/5 mx-1 flex flex-row items-center justify-center' href={project.link}><FaGithub className='pr-3' size={25}/>view project<FaArrowRight className='pl-2' size={16}/></a>
                            </p>
                        </div>

                    </div>
                ))}

            </div>
        </div>
    </section>
}
