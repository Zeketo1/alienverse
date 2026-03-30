import React from 'react'
import { FaDiscord } from "react-icons/fa6";

const Banner = () => {
    return (
        <div className='h-[93dvh] w-full'>
            <div className='relative flex items-end w-full h-full'>
                <div className='absolute top-0 left-0 w-full h-full'>
                    <img src="/images/banner.png" alt="banner" className='h-full w-full object-cover' />
                </div>
                <div className='relative bg-linear-to-b from-transparent via-black/50 to-black/50 text-center flex flex-col gap-3 items-center justify-center z-10 w-full h-fit py-4 pb-16'>
                    <h1 className='font-orbitron text-4xl font-bold text-white'>The Genesis of Alien Intelligence.</h1>
                    <p className='font-inter text-lg text-white px-4 md:px-0'>A curated collection of extraterrestrial NFTs forged from imagination and advanced digital
                        <br className='hidden md:block' /> design. Each piece tells a story from beyond the stars.</p>
                    <div className='flex flex-col md:flex-row justify-between gap-4 mt-4 w-full md:w-fit px-5 md:px-0'>
                        <button className='w-full md:w-fit px-10 py-3 md:py-2 cursor-pointer bg-[#21E786] text-black text-sm font-bakbak'>CONNECT WALLET</button>
                        <button className='flex justify-center items-center gap-2 w-full md:w-fit px-10 py-3 md:py-2 cursor-pointer border-[3px] border-[#21E786] text-white text-sm font-bakbak'>
                            <FaDiscord size={22} /> DISCORD
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Banner