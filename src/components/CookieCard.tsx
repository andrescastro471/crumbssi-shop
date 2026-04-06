import React from 'react';
import { motion } from 'framer-motion';
import { Cookie } from '../types';
interface CookieCardProps {
  cookie: Cookie;
  quantity: number;
  onAdd: (cookie: Cookie) => void;
  onRemove: (cookieId: string) => void;
}
export function CookieCard({
  cookie,
  quantity,
  onAdd,
  onRemove
}: CookieCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true
      }}
      transition={{
        duration: 0.5
      }}
      className="flex flex-col h-full bg-white/20 backdrop-blur-xl border border-white/30 rounded-[24px] p-6 shadow-glass hover:shadow-2xl transition-all duration-300">
      
      <div className="relative w-full aspect-square rounded-[16px] overflow-hidden mb-6 bg-brand-pink/50 flex items-center justify-center">
        {cookie.badge &&
        <div className="absolute top-3 left-3 z-10 bg-brand-purple text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">
            {cookie.badge}
          </div>
        }
        {cookie.image ?
        <img
          src={cookie.image}
          alt={cookie.name}
          className="w-full h-full object-cover" /> :


        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-brand-purple/20 to-brand-purple/5 flex items-center justify-center shadow-inner">
            <span className="text-4xl">🍪</span>
          </div>
        }
      </div>

      <div className="flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-3 gap-2">
          <h3 className="text-2xl font-bold text-brand-purple font-serif leading-tight">
            {cookie.name}
          </h3>
          {cookie.price &&
          <span className="text-lg font-bold text-brand-purple bg-white/50 px-2 py-1 rounded-lg">
              ${parseFloat(cookie.price).toFixed(2)}
            </span>
          }
        </div>
        <p className="text-brand-purple/80 text-sm mb-6 flex-grow leading-relaxed">
          {cookie.description}
        </p>

        {quantity > 0 ?
        <div className="flex items-center justify-between bg-white/40 rounded-full p-1.5 shadow-sm border border-white/50">
            <button
            onClick={() => onRemove(cookie.id)}
            className="w-10 h-10 rounded-full bg-white text-brand-purple font-bold flex items-center justify-center hover:bg-brand-purple hover:text-white transition-colors shadow-sm"
            aria-label="Remove one">
            
              -
            </button>
            <span className="font-bold text-brand-purple px-4 text-lg">
              {quantity} in box
            </span>
            <button
            onClick={() => onAdd(cookie)}
            className="w-10 h-10 rounded-full bg-brand-purple text-white font-bold flex items-center justify-center hover:bg-brand-purple/90 transition-colors shadow-sm"
            aria-label="Add one">
            
              +
            </button>
          </div> :

        <button
          onClick={() => onAdd(cookie)}
          className="w-full py-3.5 rounded-full font-bold text-sm tracking-wide uppercase transition-all duration-300 shadow-md bg-brand-purple text-white hover:bg-brand-purple/90 hover:scale-[1.02]">
          
            Add to Box
          </button>
        }
      </div>
    </motion.div>);

}