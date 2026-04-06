import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie } from '../types';
import { createCheckout } from '../utils/shopify';
interface BoxBuilderProps {
  boxItems: Cookie[];
}
export function BoxBuilder({ boxItems }: BoxBuilderProps) {
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const minItems = 4;
  const canCheckout = boxItems.length >= minItems;
  const itemsNeeded = minItems - boxItems.length;
  const totalItems = boxItems.length;
  const isSixPack = totalItems >= 6;
  const isTwelvePack = totalItems >= 12;
  const totalPrice = boxItems.reduce((sum, item) => {
    if (item.price) {
      return sum + parseFloat(item.price);
    }
    return sum;
  }, 0);
  const getShippingMessage = () => {
    if (isTwelvePack) return '🎉 12-Pack! FREE SHIPPING + 2 EXTRA COOKIES!';
    if (isSixPack)
    return `🎉 6-Pack! Add ${12 - totalItems} more for 12-Pack & 2 free cookies!`;
    if (canCheckout)
    return `${totalItems} cookies — Add ${6 - totalItems} more for 6-Pack!`;
    return `Add ${itemsNeeded} more! (min 4)`;
  };
  const maxVisible = 6;
  const visibleItems = boxItems.slice(0, maxVisible);
  const overflowCount = totalItems - maxVisible;
  const emptySlots = Math.max(0, minItems - totalItems);
  const handleCheckout = async () => {
    if (!canCheckout || checkingOut) return;
    const hasVariants = boxItems.some((item) => item.variantId);
    if (!hasVariants) {
      setCheckoutError(
        'Products not available for checkout. Please refresh and try again.'
      );
      setTimeout(() => setCheckoutError(null), 4000);
      return;
    }
    try {
      setCheckingOut(true);
      setCheckoutError(null);
      const checkoutUrl = await createCheckout(boxItems);
      window.location.href = checkoutUrl;
    } catch (err: any) {
      console.error('Checkout failed:', err);
      setCheckoutError(err.message || 'Checkout failed. Please try again.');
      setTimeout(() => setCheckoutError(null), 4000);
    } finally {
      setCheckingOut(false);
    }
  };
  return (
    <motion.div
      initial={{
        y: 100
      }}
      animate={{
        y: 0
      }}
      className="fixed bottom-0 left-0 right-0 z-50 p-2 sm:p-3 pointer-events-none"
      style={{
        paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))'
      }}>
      
      <div className="max-w-2xl mx-auto pointer-events-auto">
        <div className="bg-white/85 backdrop-blur-xl border border-white/50 shadow-glass rounded-xl p-2.5 sm:p-3 flex flex-col gap-2">
          {/* Top: message — always full width and visible */}
          <AnimatePresence mode="wait">
            <motion.p
              key={checkoutError || getShippingMessage()}
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              className={`text-xs sm:text-sm text-center ${checkoutError ? 'text-red-600 font-medium' : isSixPack ? 'text-brand-purple font-bold' : 'text-brand-purple/80 font-medium'}`}>
              
              {checkoutError || getShippingMessage()}
            </motion.p>
          </AnimatePresence>

          {/* Bottom: slots + checkout */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
              {visibleItems.map((item, index) =>
              <div
                key={index}
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-md border-2 border-brand-purple overflow-hidden flex-shrink-0">
                
                  {item.image ?
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover" /> :


                <span className="flex items-center justify-center w-full h-full text-xs">
                      🍪
                    </span>
                }
                </div>
              )}
              {overflowCount > 0 &&
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-md bg-brand-purple text-white text-[10px] sm:text-xs font-bold flex items-center justify-center flex-shrink-0">
                  +{overflowCount}
                </div>
              }
              {[...Array(emptySlots)].map((_, index) =>
              <div
                key={`empty-${index}`}
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-md bg-brand-purple/10 border-2 border-dashed border-brand-purple/30 flex-shrink-0" />

              )}
            </div>

            <button
              disabled={!canCheckout || checkingOut}
              onClick={handleCheckout}
              className={`flex-shrink-0 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wide uppercase transition-all duration-300 shadow-md ${canCheckout && !checkingOut ? isSixPack ? 'bg-brand-purple text-white hover:bg-brand-purple/90 animate-pulse' : 'bg-brand-purple text-white hover:bg-brand-purple/90' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
              
              {checkingOut ?
              'LOADING...' :
              `CHECKOUT ${totalPrice > 0 ? `$${totalPrice.toFixed(2)}` : ''} 🛒`}
            </button>
          </div>
        </div>
      </div>
    </motion.div>);

}