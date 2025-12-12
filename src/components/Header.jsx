import { Bars4Icon } from '@heroicons/react/24/solid'
import { useState } from 'react'

export default function Header() {
    const [toggleMenu, setToggleMenu] = useState(false);

    return <section className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b border-gray-400">
    <hedaer className="flex justify-between px-7 py-4">
        <p className="font-bold text-3xl pl-2 md:pl-16 font-hero-font"><span className='bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 bg-clip-text text-transparent'>AM</span></p>
        <nav className="hidden md:block">
            <ul className="flex text-white menu pr-28 md:pr-1 lg:pr-28 font-medium text-primary-foreground">
                <li className="px-6 py-1 hover:text-cyan-500 duration-300 "><a href="#hero"><span>Home</span></a></li>
                <li className="px-6 py-1 hover:text-cyan-500 duration-300"><a href="#about"><span>About</span></a></li>
                <li className="px-6 py-1 hover:text-cyan-500 duration-300"><a href="#experience"><span>Experience</span></a></li>
                <li className="px-6 py-1 hover:text-cyan-500 duration-300"><a href="#projects"><span>Project</span></a></li>               
                <li className=" ml-3 px-4 bg-gradient-to-r from-cyan-700 to-cyan-500 text-white py-2 rounded-full menu1 shadow-xl hover:scale-[1.05] transition-transform duration-300"><a href="#contact">Contact</a></li>
            </ul>
        </nav>
        {toggleMenu && <nav className="block md:hidden font-bold ">
            <ul onClick={() =>   setToggleMenu(!toggleMenu)} className="flex flex-col text-white mobile-nav w-1/2 right-0 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] shadow-lg border border-gray-400 z-[50] text-primary-foreground p-2">
                <li className="px-4"><a href="#home">Home</a></li>
                <li className="px-4"><a href="#about">About</a></li>
                <li className="px-4"><a href="#experience">Experience</a></li>
                <li className="px-4"><a href="#projects">Projects</a></li>
                <li className="px-4"><a href="#contact">Contact</a></li>
            </ul>
        </nav>}
        <button onClick={() => setToggleMenu(!toggleMenu)} className="block md:hidden"><Bars4Icon className='text-white h-5' /></button>
    </hedaer>
    </section>
}