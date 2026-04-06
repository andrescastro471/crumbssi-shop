import React from 'react';
import { motion } from 'framer-motion';
export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8
          }}
          className="w-full max-w-5xl rounded-[32px] overflow-hidden shadow-2xl mb-10 relative">
          
          <img
            src="/banner_pag.png"
            alt="White Ferrero Cookie pulled apart"
            className="w-full h-[40vh] md:h-[60vh] object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            delay: 0.2
          }}
          className="max-w-3xl">
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-brand-purple mb-6 leading-tight">
            DANGEROUSLY STUFFED.
            <br />
            HAND-CRAFTED.
            <br />
            SHIPPED FRESH.
          </h1>
          <p className="text-lg md:text-xl text-brand-purple/80 mb-10 font-medium max-w-2xl mx-auto">
            Experience the ultimate indulgence. Our gourmet cookies are packed
            with premium ingredients and baked to perfection.
          </p>

          <a
            href="#menu"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-brand-purple rounded-full hover:bg-brand-purple/90 hover:scale-105 transition-all duration-300 shadow-lg">
            
            BUILD YOUR 4-PACK BOX 📦
          </a>
        </motion.div>
      </div>
    </section>);

}