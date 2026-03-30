"use client";
import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

export const Timeline = ({ data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full font-sans md:px-10" ref={containerRef}>
      <div className="max-w-7xl mx-auto py-5 px-4 md:px-8 lg:px-10">
        <h1 className="text-3xl md:text-5xl text-white font-orbitron text-center mb-5 uppercase tracking-wider">
          Transmission{" "}
          <span className="text-[#21E786]">
            Timeline
          </span>{" "}
        </h1>
        <p className="text-center text-neutral-300 text-sm px-5 md:text-base font-inter max-w-2xl mx-auto">
          The journey has only begun. Here’s what lies ahead in the expansion of the alien network.
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="relative flex justify-start pt-10 md:pt-40 md:gap-10"
          >
            <div className="hidden md:block absolute left-0 md:left-1/2 md:-translate-x-1/2 w-full md:w-[50%]">
              <div className="relative h-[300px]">
                <div className="sticky h-fit top-40 self-start flex flex-col items-center">
                  <div className="h-10 w-10 rounded-full bg-transparent flex items-center justify-center">
                    <div className="relative z-[99]! h-4 w-4 rounded-full bg-[#21E786] border border-neutral-700 p-2 shadow-[0_0_15px_rgba(33,231,134,0.5)]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="md:hidden absolute left-3 w-fit">
              <div className="relative h-[300px]">
                <div className="sticky h-fit top-40 self-start flex flex-col items-center">
                  <div className="h-10 w-10 rounded-full bg-transparent flex items-center justify-center">
                    <div className="relative z-[99]! h-4 w-4 rounded-full bg-[#21E786] border border-neutral-700 p-2" />
                  </div>
                </div>
              </div>
            </div>

            <div className="relative pl-12 pr-4 md:pl-0 w-full">
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute -z-10 left-8 md:left-1/2 md:-translate-x-1/2 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-full bg-gradient-to-t from-[#21E786] via-[#21E786] to-transparent from-[0%] via-[10%] rounded-full shadow-[0_0_10px_rgba(33,231,134,0.3)]"
          />
        </div>
      </div>
    </div>
  );
};
