import React from 'react'
import TimelineDemo from '../timeline-demo'

const Roadmap = () => {
    return (
        <section id="roadmap" className="bg-[#0A0A12] py-20 relative overflow-hidden">
            {/* Background decorative Orbs */}
            <div className='absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#21E786]/5 blur-[120px] pointer-events-none' />
            <div className='absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#21E786]/5 blur-[150px] pointer-events-none' />
            
            <div className="relative z-10">
                <TimelineDemo />
            </div>
        </section>
    )
}

export default Roadmap