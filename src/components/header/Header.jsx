import React from 'react'

function Header() {
    return (
        <>
            <header className='flex justify-between items-center pl-4 pr-4 p-5 bg-black text-white font-bold shadow-2xl shadow-white'>
                <div className='font-bold pl-5 text-4xl'>Portfolio</div>
                <nav>
                    <ul className='flex items-center text-sm  gap-6'>
                        <li><a className='hover:bg-blue-700 transition-all duration-300 ease-in-out p-1 pr-4 pl-4 rounded-full' href='#'>Home</a></li>
                        <li><a className='hover:bg-blue-700 transition-all duration-300 ease-in-out p-1 pr-4 pl-4 rounded-full' href='#'>About</a></li>
                        <li><a className='hover:bg-blue-700 transition-all duration-300 ease-in-out p-1 pr-4 pl-4 rounded-full' href='#'>Service</a></li>
                        <li><a className='hover:bg-blue-700 transition-all duration-300 ease-in-out p-1 pr-4 pl-4 rounded-full' href='#'>Service</a></li>
                        <li><a className='hover:bg-blue-700 transition-all duration-300 ease-in-out p-1 pr-4 pl-4 rounded-full' href='#'>Contact</a></li>
                    </ul>
                </nav>
                <div className='flex  items-center gap-6'>
                    <button className='bg-orange-500 transition-all duration-300 ease-in-out p-2 rounded-full  pl-5 pr-5 cursor-pointer text-black hover:bg-blue-700 hover:text-white'>Hire Me</button>
                    <button className='bg-orange-500 transition-all duration-300 ease-in-out p-2 rounded-full  pl-5 pr-5 cursor-pointer text-black hover:bg-blue-700 hover:text-white'>Download CV</button>
                </div>
            </header>
        </>
    )
}

export default Header
