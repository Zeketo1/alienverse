import React, { useState, useEffect } from 'react'
import { FaDiscord } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";

const Banner = () => {
    const [imageLoaded, setImageLoaded] = useState(false);

    // Animation variants for staggered text entry
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 1.0 // Increased delay so text appears after image has slid up
            }
        }
    }

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    }

    return (
        <div className='h-[93dvh] w-full overflow-hidden bg-[#0A0A12] relative'>
            {/* Loading Shimmer/Placeholder - Visible only when image is NOT loaded */}
            <AnimatePresence>
                {!imageLoaded && (
                    <motion.div 
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className='absolute inset-0 z-0 flex items-center justify-center'
                    >
                        {/* A pulse effect to placeholders during load */}
                        <motion.div 
                            animate={{ opacity: [0.1, 0.3, 0.1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className='w-full h-full bg-[#21E786]/5'
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <div className='relative flex items-end w-full h-full'>
                {/* Banner Image - Slides up once the browser has it ready */}
                <motion.div 
                    initial={{ y: "100%", opacity: 0 }}
                    animate={imageLoaded ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className='absolute top-0 left-0 w-full h-full'
                >
                    <img 
                        src="/images/banner.png" 
                        alt="banner" 
                        onLoad={() => setImageLoaded(true)}
                        loading="eager" // Forces browser to prioritize this image
                        className='h-full w-full object-cover' 
                    />
                    {/* Dark gradient overlay for text readability */}
                    <div className='absolute inset-0 bg-linear-to-b from-[#0A0A12]/40 via-transparent to-[#0A0A12]' />
                </motion.div>

                {/* Content Overlay - Only animates in after the image is loaded */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate={imageLoaded ? "visible" : "hidden"}
                    className='relative text-center flex flex-col gap-3 items-center justify-center z-10 w-full h-fit py-4 pb-20'
                >
                    <motion.h1 
                        variants={itemVariants}
                        className='font-orbitron text-4xl md:text-6xl font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                    >
                        The Genesis of <br className='md:hidden'/> <span className='text-[#21E786]'>Alien Intelligence</span>
                    </motion.h1>
                    
                    <motion.p 
                        variants={itemVariants}
                        className='font-inter text-lg text-gray-300 px-4 md:px-0 max-w-2xl'
                    >
                        A curated collection of extraterrestrial NFTs forged from imagination and advanced digital
                        design. Each piece tells a story from beyond the stars.
                    </motion.p>
                    
                    <motion.div 
                        variants={itemVariants}
                        className='flex flex-col md:flex-row justify-between gap-4 mt-6 w-full md:w-fit px-5 md:px-0'
                    >
                        <motion.button 
                            whileHover={{ scale: 1.05, backgroundColor: "#ffffff", color: "#000000" }}
                            whileTap={{ scale: 0.95 }}
                            className='w-full md:w-fit px-10 py-4 md:py-3 cursor-pointer bg-[#21E786] text-black text-sm font-bakbak uppercase tracking-wider transition-colors shadow-[0_0_20px_rgba(33,231,134,0.3)]'
                        >
                            CONNECT WALLET
                        </motion.button>
                        
                        <motion.button 
                            whileHover={{ scale: 1.05, borderColor: "#21E786", color: "#21E786", backgroundColor: "rgba(33,231,134,0.1)" }}
                            whileTap={{ scale: 0.95 }}
                            className='flex justify-center items-center gap-2 w-full md:w-fit px-10 py-4 md:py-3 cursor-pointer border-[3px] border-white/20 text-white text-sm font-bakbak uppercase tracking-wider backdrop-blur-sm'
                        >
                            <FaDiscord size={22} /> DISCORD
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default Banner