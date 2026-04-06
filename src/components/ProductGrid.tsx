import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CookieCard } from './CookieCard';
import { Cookie } from '../types';
import { fetchProducts } from '../utils/shopify';
const FALLBACK_COOKIES: Cookie[] = [
{
  id: 'white-ferrero',
  name: 'WHITE FERRERO',
  badge: 'THE HERO',
  description:
  'Classic chocolate chip cookie with walnut chunks, stuffed with a whole Ferrero Rocher and a molten Nutella core. A golden masterpiece.',
  image: "/banner_pag.png",

  tags: ['nut-lovers', 'chocolate-lovers']
},
{
  id: 'dubai-crunch',
  name: 'DUBAI CRUNCH',
  badge: 'BEST SELLER',
  description:
  'Double chocolate decadent base filled with a creamy mix of pistachio cream and toasted kataifi crunch. Pure Middle Eastern luxury.',
  image: "/dubai.png",

  tags: ['best-sellers', 'nut-lovers']
},
{
  id: 'smores',
  name: "THE S'MORES",
  badge: 'BEST SELLER',
  description:
  "Toasted marshmallow heart wrapped in golden cookie dough, topped with Hershey's chunks. A campfire masterpiece.",
  image: "/smore.png",

  tags: ['best-sellers']
},
{
  id: 'churro',
  name: 'CHURRO',
  badge: 'BEST SELLER',
  description:
  'Golden cinnamon dough with chocolate chips, stuffed with thick, artisanal Dulce de Leche.',
  image: "/heylloyd-image-1774842121303.png",

  tags: []
},
{
  id: 'double-choc-nutella',
  name: 'DOUBLE CHOCOLATE NUTELLA',
  badge: 'BEST SELLER',
  description:
  'Deep dark cocoa dough hugging a legendary molten Nutella center.',
  image: "/double_nut.png",

  tags: ['chocolate-lovers']
},
{
  id: 'midnight-coconut',
  name: 'MIDNIGHT COCONUT',
  description:
  'Double chocolate chip cookie stuffed with velvety Raffaello coconut cream.',
  image: "/midcoco.png",

  tags: ['chocolate-lovers']
},
{
  id: 'birthday-cake',
  name: 'BIRTHDAY CAKE',
  description:
  'Classic vanilla sprinkle dough with a gooey marshmallow surprise at the center.',
  image: "/bcake.png",

  tags: []
},
{
  id: 'crunchy-cookies',
  name: 'CRUNCHY COOKIES: The Golden Bite',
  badge: 'NEW',
  description:
  'The ultimate snack for those who crave the perfect sound. These artisanal mini-cookies are baked to golden perfection, achieving an irresistible crunch that shatters into a buttery, rich finish.',
  image: "/crunchy_cookies.png",

  tags: ['chocolate-lovers']
},
{
  id: 'kinderella',
  name: 'KINDERELLA',
  badge: 'NEW',
  description:
  'Soft vanilla base with hazelnut chunks and white chocolate chips, exploding with a luxurious white hazelnut cream center.',
  image: "/kinderella.png",

  tags: ['nut-lovers']
},
{
  id: 'kinder-bueno',
  name: 'KINDER BUENO',
  badge: 'NEW',
  description:
  'Classic chocolate chip dough with hazelnut chunks, stuffed with white hazelnut cream and an entire Kinder Bueno bar.',
  image: "/kinder_bueno.png",

  tags: ['nut-lovers', 'chocolate-lovers']
},
{
  id: 'alfajor',
  name: 'ALFAJOR',
  badge: 'NEW',
  description:
  'A tropical twist: buttery coconut cookie dough stuffed with a thick, decadent layer of artisanal Dulce de Leche.',
  image: "/alfajor.png",

  tags: []
},
{
  id: 'pistachio',
  name: 'PISTACHIO',
  badge: 'NEW',
  description:
  'Green pistachio-infused dough with white chocolate chunks, stuffed with a velvety, intense pistachio cream heart.',
  image: "/pistachio.png",

  tags: ['nut-lovers']
}];

const filters = [
{
  id: 'all',
  label: 'All Flavors'
},
{
  id: 'best-sellers',
  label: 'Best Sellers'
},
{
  id: 'nut-lovers',
  label: 'Nut Lovers'
},
{
  id: 'chocolate-lovers',
  label: 'Chocolate Lovers'
}];

interface ProductGridProps {
  boxItems: Cookie[];
  onAdd: (cookie: Cookie) => void;
  onRemove: (cookieId: string) => void;
}
export function ProductGrid({ boxItems, onAdd, onRemove }: ProductGridProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [products, setProducts] = useState<Cookie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    loadProducts();
  }, []);
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const shopifyProducts = await fetchProducts();
      if (shopifyProducts && shopifyProducts.length > 0) {
        setProducts(shopifyProducts);
      } else {
        setProducts(FALLBACK_COOKIES);
      }
    } catch (err) {
      console.error('Failed to load Shopify products, using fallback.', err);
      setError('Failed to load live inventory. Displaying standard menu.');
      setProducts(FALLBACK_COOKIES);
    } finally {
      setLoading(false);
    }
  };
  const filteredCookies =
  activeFilter === 'all' ?
  products :
  products.filter((c) =>
  c.tags?.some(
    (tag) =>
    tag === activeFilter ||
    tag.startsWith(activeFilter.replace(/s$/, '')) ||
    activeFilter.startsWith(tag.replace(/s$/, ''))
  )
  );
  const getQuantity = (cookieId: string) => {
    return boxItems.filter((item) => item.id === cookieId).length;
  };
  return (
    <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-brand-purple mb-4">
          THE MENU
        </h2>
        <p className="text-brand-purple/80 text-lg max-w-2xl mx-auto mb-8">
          12 dangerously stuffed flavors. Build your 6-Pack or 12-Pack box and
          unlock nationwide free shipping.
        </p>

        {error &&
        <div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg mb-6 inline-flex items-center gap-3 text-sm">
            <span>{error}</span>
            <button
            onClick={loadProducts}
            className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase hover:bg-red-700 transition-colors">
            
              Retry
            </button>
          </div>
        }
      </div>

      {loading ?
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[...Array(6)].map((_, i) =>
        <div
          key={i}
          className="animate-pulse bg-white/20 backdrop-blur-xl border border-white/30 rounded-[24px] p-6 h-[400px]">
          
              <div className="w-full aspect-square rounded-[16px] bg-brand-pink/50 mb-6"></div>
              <div className="h-6 bg-brand-purple/20 rounded w-3/4 mb-3"></div>
              <div className="h-4 bg-brand-purple/10 rounded w-full mb-2"></div>
              <div className="h-4 bg-brand-purple/10 rounded w-5/6 mb-6"></div>
              <div className="h-12 bg-brand-purple/20 rounded-full w-full mt-auto"></div>
            </div>
        )}
        </div> :

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        
          <AnimatePresence mode="popLayout">
            {filteredCookies.map((cookie) =>
          <motion.div
            key={cookie.id}
            layout
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.9
            }}
            transition={{
              duration: 0.3
            }}>
            
                <CookieCard
              cookie={cookie}
              quantity={getQuantity(cookie.id)}
              onAdd={onAdd}
              onRemove={onRemove} />
            
              </motion.div>
          )}
          </AnimatePresence>
        </motion.div>
      }
    </section>);

}