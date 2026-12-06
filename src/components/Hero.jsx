import { FaFile } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
    const config = {
        subtitle: "Computer Science Student  |  Aspiring Full-Stack Developer",
        Link: "https://drive.google.com/file/d/1pslMek9Zjg6VfDfPUrMae8A2tNjn5rHJ/view?usp=drivesdk",
        Link2: "#projects"
    }

    return <section className=' flex flex-col md:flex-row px-5 pt-64 pb-52 md:pb-32 md:pt-48  bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] justify-center' id="hero">
        <div className="inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(var(--primary)/0.15)_0%,_transparent_50%)]" />
      <div className=" inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_hsl(var(--secondary)/0.1)_0%,_transparent_50%)]" />
        <div className=' py-5 h-fullull flex flex-col'>
            <h1 className='text-center text-white text-5xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-4 md:mb-8'>Hi, I'm <span className='text-cyan-300'>Athish</span></h1>
            <p className='text-center text-cyan-300 menu1 md:text-xl text-primary-foreground mb-3 md:mb-6 font-medium opacity-90'>{config.subtitle}</p>
            <p className='text-center text-white text-xs md:text-xl text-primary-foreground mb-3 md:mb-6 mx-auto leading-relaxed w-auto md:w-7/12 opacity-85'>
                I'm a passionate developer I build beautiful, responsive web applications with modern technologies.
                Let's create something amazing together.
            </p>
            <div className="flex flex-col  md:flex-row items-center justify-center mt-4">
                <button className=" w-3/6 md:w-2/12 h-10 md:h-14 bg-gradient-to-r from-sky-900 to-sky-950 text-white button2 mx-3 md:mx-6 hover:scale-105 shadow-lg transition-transform duration-200">
                    <p className="  text-primary-foreground font-medium ">
                        <a href={config.Link} className='flex flex-row items-center justify-center'>View Resume<FaFile className="pl-3" size={22} /></a>
                    </p>
                </button>
                <button className="w-3/6 md:w-2/12 mt-5 md:mt-0 h-10 md:h-14 bg-gradient-to-r from-cyan-700 via-cyan-500 to-cyan-700 text-white button2 mx-3 md:mx-5 hover:scale-105 shadow-lg transition-transform duration-200">
                    <p className=" text-primary-foreground font-bold">
                        <a href={config.Link2} className='flex flex-row items-center justify-center'>View Projects<FaArrowRight className="pl-3" size={23}/></a>
                    </p>
                </button>
            </div>

        </div>
    </section>
}

//bg-gradient-to-r from-sky-800 via-cyan-600 to-teal-600
//bg-gradient-to-r from-[#0F0F0F] via-[#1C1C1C] to-[#2A2A2A]
/*1. Midnight Sky

#0F0C29 → #302B63 → #24243E
Deep bluish-purple, premium look.

2. Dark Sapphire

#0F2027 → #203A43 → #2C5364
Dark teal-blue, clean and professional.

3. Cyber Neon

#000000 → #0F0F3F → #2A00A2
Black + deep indigo with a slight neon feel.

4. Dark Galaxy

#0B0F19 → #1A1F2B → #232A3B
Soft futuristic gray-blues, very subtle.

5. Shadow Purple

#1A0026 → #3A0A4B → #5B247A
Dark purple tones, elegant and aesthetic.

6. Carbon Smoke

#0F0F0F → #1C1C1C → #2A2A2A
For a super minimal dark theme look.

7. Blue Noir

#0A0F1F → #0F1F3D → #1A2F5A
Dark navy gradient—great with sky-blue accent.

8. Dark Crimson Glow

#18000C → #390015 → #5A001F*/