import React, { useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
    const [searched, setSearched] = useState(false);


    const handleSearch = async(e)=>{
        e.preventDefault();
        setSearched(!searched);
    }
    useEffect(() => {
        document.title = "Meal Spot"
    }, [])
    return (
        <div className="min-h-screen flex flex-col items-center bg-[#000000] text-[#eef0f3]">

            {/* Header */}
            <header className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-150 rounded-4xl border
             border-white/10 bg-[#1d2024]/25 backdrop-blur-md">
                <nav className="flex h-15 items-center justify-between pl-6 pr-2.5">
                    <Link to="" className='font-bold text-[1rem]'>MEAL SPOT</Link>

                    <div className=' gap-5 text-sm mr-5'>
                        <Link>Contact us</Link>
                    </div>

                <button className='rounded-2xl px-5 bg-white text-black flex justify-center item-center py-2 font-bold'
                >Rgister</button>

                </nav>
            </header>
            {/* search */}
            <section className='pt-25 h-35 flex'>
                <button className='rounded-2xl px-10 bg-white text-black flex justify-center item-center py-2 font-black'>
                    Your location
                </button>
                <form
                onSubmit={handleSearch}
                className='flex gap-1'>
                    <input
                        type="search"
                        placeholder='search restaurent neare by you'
                        className='bg-white/30 w-50 md:w-100 pl-5 py-1 rounded-3xl outline-none border border-[#b2b8c0]
                         focus:border-[#eef0f3] focus:border-2'
                    />
                    <button className='bg-[#eef0f3] text-black font-semibold rounded-3xl px-4'>search</button>
                </form>

            </section>

            {/* hero */}
            <section className='w-full flex justify-center mt-5'>


                {searched && <div className='h-100 w-[90%] bg-amber-50/50 rounded-2xl scroll-auto shadow-2xl shadow-white/30'>

                </div> || <div className='h-100 w-[90%] bg-amber-50/50 rounded-2xl scroll-auto flex justify-center items-center
                shadow-2xl shadow-white/30'>
                        
                    </div>}

            </section>
            {/* info */}
            <section>
                
            </section>
            {/* footer */}
            <footer>

            </footer>
        </div>
    )
}