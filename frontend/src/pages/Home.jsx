import React, { useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom';

export default function Home() {

    useEffect(() => {
        document.title = "Meal Spot"
    }, [])
    return (
        <div className="min-h-screen flex flex-col items-center bg-[#000000] text-[#eef0f3]">

            {/* Header */}
            <header className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-150 rounded-4xl border
             border-white/10 bg-[#1d2024]/25 backdrop-blur-md">
                <nav className="flex h-15 items-center justify-between pl-6 pr-2.5">
                    <Link to="" className='font-semibold'>MEAL SPOT</Link>

                    <div className=' hidden md:flex gap-5 text-sm'>
                        <Link>Service</Link>
                        <Link>Contact us</Link>
                    </div>
                    <div className='h-10 w-20 mr-2 flex justify-center items-center'>
                        <button
                            className='px-5 rounded-3xl py-1 bg-[#74680b] hover:bg-[#9c8312] border border-white/10
                             hover:text-lg'>
                            Register</button>
                    </div>

                </nav>
            </header>
            {/* search */}
            <section className='pt-30'>
                <div className='flex gap-1'>
                    <input
                        type="text"
                        placeholder='search restaurent'
                        className='bg-white/30 w-50 md:w-100 pl-5 py-2 rounded-3xl outline-none border-2 border-[#86780c]
                         focus:border-[#74680b]'
                    />
                    <button className='bg-[#74680b] rounded-2xl px-4'>search</button>
                </div>

            </section>

            {/* hero */}
            <section className='w-full flex items-center'>
                <div className='h-100 w-full bg-amber-50/5 scroll-auto'>
            
                </div>
            </section>
            <footer>

            </footer>
        </div>
    )
}