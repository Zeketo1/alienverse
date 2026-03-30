import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const collectionItems = [
    { id: 1, name: 'Zyron Prime', image: '/images/collection/1.png', rarity: 'Legendary', price: '1.84' },
    { id: 2, name: 'Vexar Noth', image: '/images/collection/2.png', rarity: 'Epic', price: '0.92' },
    { id: 3, name: 'Kael Drifter', image: '/images/collection/3.png', rarity: 'Legendary', price: '2.11' },
    { id: 4, name: 'Orix Phantom', image: '/images/collection/4.png', rarity: 'Rare', price: '0.67' },
    { id: 5, name: 'Thalos Vein', image: '/images/collection/5.png', rarity: 'Epic', price: '1.05' },
    { id: 6, name: 'Myrr Spectra', image: '/images/collection/6.png', rarity: 'Rare', price: '0.73' },
    { id: 7, name: 'Nexis Void', image: '/images/collection/7.png', rarity: 'Legendary', price: '2.48' },
    { id: 8, name: 'Quell Shade', image: '/images/collection/8.png', rarity: 'Epic', price: '1.19' },
    { id: 9, name: 'Drex Ombra', image: '/images/collection/9.png', rarity: 'Rare', price: '0.58' },
    { id: 10, name: 'Zyphen Glow', image: '/images/collection/10.png', rarity: 'Epic', price: '1.33' },
    { id: 11, name: 'Axion Flare', image: '/images/collection/11.png', rarity: 'Legendary', price: '1.97' },
    { id: 12, name: 'Helix Surge', image: '/images/collection/12.png', rarity: 'Epic', price: '1.08' },
    { id: 13, name: 'Vorn Pulse', image: '/images/collection/13.png', rarity: 'Rare', price: '0.81' },
    { id: 14, name: 'Cryon Wisp', image: '/images/collection/14.png', rarity: 'Legendary', price: '2.25' },
    { id: 15, name: 'Olith Ember', image: '/images/collection/15.png', rarity: 'Epic', price: '1.14' },
]

const rarityColors = {
    Legendary: 'text-yellow-400',
    Epic: 'text-purple-400',
    Rare: 'text-blue-400',
}

const Collection = () => {
    const [showAll, setShowAll] = useState(false)
    const [hoveredId, setHoveredId] = useState(null)
    const displayedItems = showAll ? collectionItems : collectionItems.slice(0, 8)

    return (
        <section className='relative w-full bg-[#0A0A12] overflow-hidden py-20 md:py-28'>
            <div className='absolute inset-0 opacity-10 pointer-events-none'>
                <div className='absolute top-0 left-0 w-full h-full'
                    style={{
                        backgroundImage: 'linear-gradient(rgba(33,231,134,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(33,231,134,0.1) 1px, transparent 1px)',
                        backgroundSize: '60px 60px'
                    }}
                />
            </div>
            <div className='absolute top-1/4 -left-40 w-96 h-96 rounded-full bg-[#21E786]/5 blur-[120px] pointer-events-none' />
            <div className='absolute bottom-1/4 -right-40 w-80 h-80 rounded-full bg-[#21E786]/8 blur-[100px] pointer-events-none' />

            <div className='relative z-10 max-w-7xl mx-auto px-5 md:px-10'>
                <div className='flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14'>
                    <div>
                        <div className='flex items-center gap-3 mb-4'>
                            <div className='w-8 h-[2px] bg-[#21E786]' />
                            <span className='font-bakbak text-[#21E786] text-sm tracking-[0.3em] uppercase'>The Collection</span>
                        </div>
                        <h2 className='font-orbitron text-3xl md:text-4xl font-bold text-white leading-tight'>
                            Entities From the <span className='text-[#21E786]'>Abyss</span>
                        </h2>
                        <p className='font-inter text-gray-400 mt-3 max-w-xl'>
                            Explore a diverse range of alien beings, intelligent humanoids, cosmic organisms and more. Each NFT is uniquely generated with distinct traits.
                        </p>
                    </div>
                    <div className='flex items-center gap-3'>
                        <span className='font-inter text-sm text-gray-500'>{collectionItems.length} entities</span>
                        <div className='w-px h-4 bg-white/20' />
                        <span className='font-inter text-sm text-[#21E786]'>Genesis Series</span>
                    </div>
                </div>

                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6'>
                    {displayedItems.map((item) => (
                        <motion.div
                            key={item.id}
                            onMouseEnter={() => setHoveredId(item.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            whileHover={{ y: -8, scale: 1.02 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            className='group relative bg-[#12121F] rounded-sm overflow-hidden border border-white/5 hover:border-[#21E786]/50 cursor-pointer shadow-lg'
                        >
                            <div className='relative aspect-square overflow-hidden'>
                                <motion.img
                                    src={item.image}
                                    alt={item.name}
                                    animate={{ scale: hoveredId === item.id ? 1.1 : 1 }}
                                    transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                                    className='w-full h-full object-cover'
                                />

                                <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent' />

                                <motion.div 
                                    className='absolute inset-0 pointer-events-none'
                                    animate={hoveredId === item.id ? { x: ['-100%', '100%'] } : { x: '-100%' }}
                                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                                    style={{
                                        background: 'linear-gradient(105deg, transparent 30%, rgba(33,231,134,0.1) 50%, rgba(255,255,255,0.06) 55%, transparent 70%)'
                                    }}
                                />

                                <div className={`absolute top-3 right-3 transition-opacity duration-300 ${hoveredId === item.id ? 'opacity-0' : 'opacity-100'}`}>
                                    <span className={`font-bakbak text-[10px] tracking-wider uppercase px-2 py-1 bg-black/60 backdrop-blur-sm border border-white/10 ${rarityColors[item.rarity]}`}>
                                        {item.rarity}
                                    </span>
                                </div>

                                <AnimatePresence>
                                    {hoveredId === item.id && (
                                        <motion.div 
                                            initial={{ y: '100%' }}
                                            animate={{ y: 0 }}
                                            exit={{ y: '100%' }}
                                            transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
                                            className='absolute bottom-0 left-0 right-0'
                                        >
                                            <div className='m-2 rounded-sm p-3 md:p-4 bg-[#0a0a12]/70 backdrop-blur-md border border-[#21e786]/30'>
                                                <div className='flex items-start justify-between gap-2'>
                                                    <div>
                                                        <p className='font-orbitron text-xs md:text-sm font-bold text-white leading-tight'>{item.name}</p>
                                                        <p className='font-inter text-[10px] text-[#21E786] mt-0.5 tracking-wider'>Entity #{String(item.id).padStart(4, '0')}</p>
                                                    </div>
                                                    <span className={`font-bakbak text-[9px] tracking-wider uppercase px-2 py-1 border border-white/10 bg-black/40 ${rarityColors[item.rarity]}`}>
                                                        {item.rarity}
                                                    </span>
                                                </div>
                                                <div className='flex items-center justify-between mt-3 pt-2.5 border-t border-white/10'>
                                                    <div>
                                                        <p className='font-inter text-[9px] text-gray-500 uppercase tracking-wider'>Floor Price</p>
                                                        <p className='font-orbitron text-xs font-bold text-[#21E786]'>{item.price} ETH</p>
                                                    </div>
                                                    <button className='font-bakbak text-[10px] px-4 py-1.5 bg-[#21E786] text-black hover:bg-white transition-colors duration-200'>
                                                        MINT
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className={`absolute bottom-0 left-0 right-0 p-3 md:p-4 transition-opacity duration-200 ${hoveredId === item.id ? 'opacity-0' : 'opacity-100'}`}>
                                    <p className='font-orbitron text-xs md:text-sm font-bold text-white'>{item.name}</p>
                                    <p className='font-inter text-[10px] md:text-xs text-gray-400 mt-0.5'>Entity #{String(item.id).padStart(4, '0')}</p>
                                </div>
                            </div>

                            <div className={`flex items-center justify-between px-3 md:px-4 py-2.5 md:py-3 border-t border-white/5 transition-opacity duration-200 ${hoveredId === item.id ? 'opacity-0' : 'opacity-100'}`}>
                                <div className='flex flex-col'>
                                    <span className='font-inter text-[10px] text-gray-500'>Floor Price</span>
                                    <span className='font-orbitron text-xs md:text-sm font-bold text-[#21E786]'>{item.price} ETH</span>
                                </div>
                                <button className='font-bakbak text-[10px] md:text-xs px-3 py-1.5 border border-[#21E786]/30 text-[#21E786] hover:bg-[#21E786] hover:text-black transition-all duration-300'>
                                    VIEW
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className='flex justify-center mt-12'>
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className='px-10 py-3 md:py-2 cursor-pointer border-[3px] border-[#21E786] text-white text-sm font-bakbak hover:bg-[#21E786] hover:text-black transition-all duration-300'
                    >
                        {showAll ? 'SHOW LESS' : 'VIEW ALL ENTITIES'}
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Collection