import React from 'react'
import { motion } from 'motion/react'
import { FaDiscord, FaTwitter, FaInstagram, FaTelegramPlane } from 'react-icons/fa'
import Logo from '../custom/logo'

const Footer = () => {
    return (
        <footer className='relative w-full bg-[#0A0A12] border-t border-white/5 pt-20 pb-10 overflow-hidden'>
            {/* Background elements */}
            <div className='absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-[#21E786]/50 to-transparent' />
            <div className='absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#21E786]/5 blur-[100px] pointer-events-none' />
            
            <div className='relative z-10 max-w-7xl mx-auto px-5 md:px-10'>
                {/* Newsletter Section */}
                <div className='relative mb-20 p-8 md:p-12 rounded-2xl overflow-hidden border border-white/10'
                    style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)' }}
                >
                    <div className='absolute top-0 right-0 w-32 h-32 bg-[#21E786]/10 blur-[60px] -mr-16 -mt-16 rounded-full' />
                    
                    <div className='flex flex-col lg:flex-row items-center justify-between gap-10'>
                        <div className='max-w-xl text-center lg:text-left'>
                            <h3 className='font-orbitron text-2xl md:text-3xl font-bold text-white mb-4'>
                                Join the <span className='text-[#21E786]'>Collective</span>
                            </h3>
                            <p className='font-inter text-gray-400'>
                                Get the latest updates on new entities, mystery drops, and cosmic events before anyone else in the galaxy.
                            </p>
                        </div>
                        
                        <div className='w-full max-w-md'>
                            <form className='relative flex flex-col sm:flex-row gap-3 pt-2' onSubmit={(e) => e.preventDefault()}>
                                <div className='relative grow'>
                                    <input 
                                        type='email' 
                                        placeholder='Enter your transmission address' 
                                        className='w-full bg-black/40 border border-white/10 rounded-sm px-5 py-3.5 font-inter text-sm text-white focus:outline-none focus:border-[#21E786]/50 transition-all placeholder:text-gray-600'
                                    />
                                    <div className='absolute bottom-0 left-0 h-px w-0 bg-[#21E786] transition-all duration-300 group-focus-within:w-full' />
                                </div>
                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className='px-8 py-3.5 bg-[#21E786] text-black font-bakbak text-sm uppercase tracking-wider h-full cursor-pointer hover:bg-white transition-colors duration-300'
                                >
                                    Subscribe
                                </motion.button>
                            </form>
                            <p className='font-inter text-[10px] text-gray-500 mt-3 text-center lg:text-left uppercase tracking-tighter'>
                                No spam. Only hyper-speed updates.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Links Grid */}
                <div className='grid grid-cols-2 lg:grid-cols-5 gap-10 mb-16'>
                    <div className='col-span-2'>
                        <div className='mb-6'>
                            <Logo color='#21E786' />
                        </div>
                        <p className='font-inter text-gray-500 text-sm max-w-xs leading-relaxed'>
                            The definitive NFT collection of alien entities. Each piece is a fragment of a larger cosmic narrative waiting to be explored.
                        </p>
                        <div className='flex items-center gap-4 mt-8'>
                            {[
                                { icon: FaDiscord, link: '#' },
                                { icon: FaTwitter, link: '#' },
                                { icon: FaInstagram, link: '#' },
                                { icon: FaTelegramPlane, link: '#' }
                            ].map((social, i) => (
                                <motion.a 
                                    key={i}
                                    href={social.link}
                                    whileHover={{ y: -3, color: '#21E786' }}
                                    className='w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-400 transition-colors duration-300'
                                >
                                    <social.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className='font-orbitron text-sm font-bold text-white mb-6 uppercase tracking-wider'>Marketplace</h4>
                        <ul className='flex flex-col gap-3'>
                            {['All NFTs', 'Art', 'Collectibles', 'Domains'].map((item) => (
                                <li key={item}>
                                    <a href='#' className='font-inter text-sm text-gray-500 hover:text-[#21E786] transition-colors duration-200'>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className='font-orbitron text-sm font-bold text-white mb-6 uppercase tracking-wider'>Community</h4>
                        <ul className='flex flex-col gap-3'>
                            {['Discord', 'Forum', 'Governance', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href='#' className='font-inter text-sm text-gray-500 hover:text-[#21E786] transition-colors duration-200'>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className='font-orbitron text-sm font-bold text-white mb-6 uppercase tracking-wider'>Company</h4>
                        <ul className='flex flex-col gap-3'>
                            {['About', 'Careers', 'Brand Assets', 'Blog'].map((item) => (
                                <li key={item}>
                                    <a href='#' className='font-inter text-sm text-gray-500 hover:text-[#21E786] transition-colors duration-200'>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className='flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4'>
                    <p className='font-inter text-[11px] text-gray-600 uppercase tracking-[0.2em]'>
                        &copy; 2026 ALIENVERSE. ALL RIGHTS RESERVED.
                    </p>
                    <div className='flex items-center gap-8'>
                        <a href='#' className='font-inter text-[11px] text-gray-600 hover:text-white uppercase tracking-[0.2em] transition-colors'>
                            Privacy Policy
                        </a>
                        <a href='#' className='font-inter text-[11px] text-gray-600 hover:text-white uppercase tracking-[0.2em] transition-colors'>
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
            
            {/* Corner Decorative Elements */}
            <div className='absolute bottom-0 right-0 w-32 h-32 opacity-20 pointer-events-none'>
                <div className='absolute bottom-6 right-6 w-[2px] h-12 bg-[#21E786]' />
                <div className='absolute bottom-6 right-6 w-12 h-[2px] bg-[#21E786]' />
            </div>
        </footer>
    )
}

export default Footer