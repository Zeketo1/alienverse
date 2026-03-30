import React from "react";
import { Timeline } from "@/components/ui/timeline";

export default function TimelineDemo() {
  const processSteps = [
    {
      title: "Phase 1: Genesis launch",
      description: "Launching our core collection of 10,000 unique alien entities. The first contact with the human species. Each NFT serves as a gateway to the broader Alienverse ecosystem.",
      image: "/images/phase1.png"
    },
    {
      title: "Phase 2: Introduce Rare Species",
      description: "Expanding the archive with 50 ultra-rare species from distant galaxies. These entities possess unique biological traits and enhanced narrative fragments.",
      image: "/images/collection/1.png"
    },
    {
      title: "Phase 3: Interactive Database",
      description: "A comprehensive digital vault for owners to explore the lore, biology, and origin of their entities. Every alien tells a story within the cosmic archive.",
      image: "/images/phase3.png"
    },
    {
      title: "Phase 4: Community Expansion",
      description: "The Alienverse community takes control. Introduction of governance, collaborative world-building, and high-tier utility for our collective members.",
      image: "/images/about-alien.png"
    }
  ];

  const data = [
    {
      title: processSteps[0].title,
      content: (
        <div className="flex flex-wrap justify-between mb-10 gap-4 pt-10 md:pt-0">
          <div className="flex justify-center flex-col md:h-52 lg:h-[300px] w-full md:w-[45%]">
            <div className="flex items-center mb-4 gap-2">
              <h1 className="capitalize text-2xl font-orbitron font-bold text-[#21E786] drop-shadow-[0_0_10px_rgba(33,231,134,0.3)]">
                {processSteps[0].title}
              </h1>
            </div>
            <p className="font-inter text-gray-400 leading-relaxed">
              {processSteps[0].description}
            </p>
          </div>
          <div className="w-full md:w-[45%] relative group">
            <div className="absolute inset-0 bg-[#21E786]/20 blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-lg" />
            <img
              src={processSteps[0].image}
              alt="Genesis launch"
              className="relative h-[250px] w-full rounded-lg object-cover border border-white/10 shadow-2xl md:h-52 lg:h-[300px]"
            />
          </div>
        </div>
      ),
    },
    {
      title: processSteps[1].title,
      content: (
        <div className="flex flex-wrap flex-row-reverse justify-between mb-10 gap-4 pt-10 md:pt-0">
          <div className="flex justify-center flex-col md:h-52 lg:h-[300px] w-full md:w-[45%]">
            <div className="flex items-center mb-4 gap-2">
              <h1 className="capitalize text-2xl font-orbitron font-bold text-[#21E786] drop-shadow-[0_0_10px_rgba(33,231,134,0.3)]">
                {processSteps[1].title}
              </h1>
            </div>
            <p className="font-inter text-gray-400 leading-relaxed md:text-right">
              {processSteps[1].description}
            </p>
          </div>
          <div className="w-full md:w-[45%] relative group">
             <div className="absolute inset-0 bg-[#21E786]/20 blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-lg" />
            <img
              src={processSteps[1].image}
              alt="Rare Species"
              className="relative h-[250px] w-full rounded-lg object-cover border border-white/10 shadow-2xl md:h-52 lg:h-[300px]"
            />
          </div>
        </div>
      ),
    },
    {
      title: processSteps[2].title,
      content: (
        <div className="flex flex-wrap justify-between mb-10 gap-4 pt-10 md:pt-0">
          <div className="flex justify-center flex-col md:h-52 lg:h-[300px] w-full md:w-[45%]">
            <div className="flex items-center mb-4 gap-2">
              <h1 className="capitalize text-2xl font-orbitron font-bold text-[#21E786] drop-shadow-[0_0_10px_rgba(33,231,134,0.3)]">
                {processSteps[2].title}
              </h1>
            </div>
            <p className="font-inter text-gray-400 leading-relaxed">
              {processSteps[2].description}
            </p>
          </div>
          <div className="w-full md:w-[45%] relative group">
             <div className="absolute inset-0 bg-[#21E786]/20 blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-lg" />
            <img
              src={processSteps[2].image}
              alt="Interactive Database"
              className="relative h-[250px] w-full rounded-lg object-cover border border-white/10 shadow-2xl md:h-52 lg:h-[300px]"
            />
          </div>
        </div>
      ),
    },
    {
      title: processSteps[3].title,
      content: (
        <div className="flex flex-wrap flex-row-reverse justify-between mb-10 gap-4 pt-10 md:pt-0">
          <div className="flex justify-center flex-col md:h-52 lg:h-[300px] w-full md:w-[45%]">
            <div className="flex items-center mb-4 gap-2">
              <h1 className="capitalize text-2xl font-orbitron font-bold text-[#21E786] drop-shadow-[0_0_10px_rgba(33,231,134,0.3)]">
                {processSteps[3].title}
              </h1>
            </div>
            <p className="font-inter text-gray-400 leading-relaxed md:text-right">
              {processSteps[3].description}
            </p>
          </div>
          <div className="w-full md:w-[45%] relative group">
             <div className="absolute inset-0 bg-[#21E786]/20 blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-lg" />
            <img
              src={processSteps[3].image}
              alt="Community Expansion"
              className="relative h-[250px] w-full rounded-lg object-cover border border-white/10 shadow-2xl md:h-52 lg:h-[300px]"
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip py-10">
      <Timeline data={data} />
    </div>
  );
}
