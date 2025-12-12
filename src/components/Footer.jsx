import { FaLinkedin , FaInstagram , FaGithub} from "react-icons/fa";

export default function Footer() {
const config = {
        subtitle : "I'm an Aspiring Full-Stack Developer",
        social : {
            github : "https://github.com/Athishinsta",
            linkedin : "https://www.linkedin.com/in/athish-m-0386ba324/",
            instagram : "https://www.instagram.com/_athish_15/"
        }
    }

    return <section className='top-0 left-0 right-0 z-50 bg-card/90 border-t border-gray-400'>
        <div className="pt-5 pb-3 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] text-center text-cyan-300">
        <p className="pb-3">&copy; athish protfolio</p>
        <div className='flex items-center justify-center'>
                <a className='pr-10 hover:text-cyan-300 text-white' href={config.social.github}><FaGithub size={27} /></a>
                <a className='pr-10 hover:text-cyan-300 text-white' href={config.social.linkedin}><FaLinkedin size={27} /></a>
                <a className='hover:text-cyan-300 text-white' href={config.social.instagram}><FaInstagram size={27} /></a>
            </div>
        </div>
        </section>
}