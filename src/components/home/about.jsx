import React from 'react'
import { motion } from 'motion/react'

const About = () => {
    // Fade in from side animation
    const fadeFromSide = (direction) => ({
        hidden: { 
            x: direction === 'left' ? -50 : 50, 
            opacity: 0 
        },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    })

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    }

    const statItem = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    }

    return (
        <section id='about' className='relative w-full bg-[#0A0A12] overflow-hidden py-20 md:py-28'>
            {/* Background decorative elements */}
            <div className='absolute inset-0 opacity-10 pointer-events-none'>
                <div className='absolute top-0 left-0 w-full h-full'
                    style={{
                        backgroundImage: 'linear-gradient(rgba(33,231,134,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(33,231,134,0.1) 1px, transparent 1px)',
                        backgroundSize: '60px 60px'
                    }}
                />
            </div>
            
            <div className='absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#21E786]/10 blur-[120px] pointer-events-none' />
            <div className='absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-[#21E786]/5 blur-[100px] pointer-events-none' />

            <div className='relative z-10 max-w-7xl mx-auto px-5 md:px-10'>
                {/* Section label */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='flex items-center gap-3 mb-10'
                >
                    <div className='w-8 h-[2px] bg-[#21E786]' />
                    <span className='font-bakbak text-[#21E786] text-sm tracking-[0.3em] uppercase'>About the project</span>
                </motion.div>

                <div className='flex flex-col lg:flex-row items-center gap-12 lg:gap-16'>
                    {/* Image side */}
                    <motion.div 
                        variants={fadeFromSide('left')}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className='relative w-full lg:w-1/2 flex justify-center'
                    >
                        <div className='relative'>
                            {/* Decorative border frame */}
                            <motion.div 
                                animate={{ scale: [1, 1.05, 1] }} 
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className='absolute -inset-3 border border-[#21E786]/20 rounded-sm' 
                            />
                            <div className='absolute -inset-6 border border-[#21E786]/10 rounded-sm' />
                            
                            <div className='absolute -top-6 -left-6 w-4 h-4 border-t-2 border-l-2 border-[#21E786]' />
                            <div className='absolute -top-6 -right-6 w-4 h-4 border-t-2 border-r-2 border-[#21E786]' />
                            <div className='absolute -bottom-6 -left-6 w-4 h-4 border-b-2 border-l-2 border-[#21E786]' />
                            <div className='absolute -bottom-6 -right-6 w-4 h-4 border-b-2 border-r-2 border-[#21E786]' />

                            <img
                                src="/images/collection/11.png"
                                alt="Alien Entity"
                                className='w-full max-w-md lg:max-w-lg object-cover rounded-sm border border-white/10'
                            />
                            <div className='absolute inset-0 bg-linear-to-t from-[#0A0A12] via-transparent to-transparent opacity-40 rounded-sm' />
                        </div>
                    </motion.div>

                    {/* Content side */}
                    <motion.div 
                        variants={fadeFromSide('right')}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className='w-full lg:w-1/2 flex flex-col gap-6'
                    >
                        <h2 className='font-orbitron text-3xl md:text-5xl font-bold text-white leading-tight uppercase tracking-tight'>
                            Fragments of the <br />
                            <span className='text-[#21E786]'>Unknown Universe</span>
                        </h2>

                        <div className='w-16 h-[3px] bg-[#21E786] shadow-[0_0_10px_rgba(33,231,134,0.5)]' />

                        <p className='font-inter text-base md:text-lg text-gray-300 leading-relaxed max-w-xl'>
                            This project is a digital archive of alien entities, each uniquely designed to represent life forms from unknown galaxies.
                        </p>

                        <p className='font-inter text-base md:text-lg text-gray-500 leading-relaxed max-w-xl border-l border-[#21E786]/30 pl-6'>
                            These NFTs are more than visuals — they are identities, stories, and fragments of a larger cosmic narrative.
                        </p>

                        {/* Stats items with staggered entry */}
                        <motion.div 
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className='flex flex-wrap gap-8 mt-4 pt-6 border-t border-white/10'
                        >
                            {[
                                { number: '10K+', label: 'Unique Entities' },
                                { number: '∞', label: 'Galaxies Explored' },
                                { number: '1', label: 'Cosmic Narrative' }
                            ].map((stat, i) => (
                                <motion.div key={i} variants={statItem} className='flex flex-col'>
                                    <span className='font-orbitron text-2xl md:text-3xl font-bold text-[#21E786] uppercase tracking-wider drop-shadow-sm'>
                                        {stat.number}
                                    </span>
                                    <span className='font-inter text-sm text-gray-500 mt-1 uppercase tracking-widest'>
                                        {stat.label}
                                    </span>
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.div className='mt-8'>
                            <motion.button 
                                whileHover={{ scale: 1.05, backgroundColor: "#ffffff", color: "#000000", borderColor: "#ffffff" }}
                                whileTap={{ scale: 0.95 }}
                                className='px-10 py-4 md:py-3 cursor-pointer border-[3px] border-[#21E786] text-white text-sm font-bakbak tracking-widest transition-colors duration-300 shadow-[0_0_20px_rgba(33,231,134,0.15)]'
                            >
                                EXPLORE COLLECTION
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default About