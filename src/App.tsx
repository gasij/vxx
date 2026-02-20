/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Wheat, Utensils, Leaf, ChefHat, Heart, Menu, X, Snowflake } from 'lucide-react';
import { useState } from 'react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-sand)] text-[var(--color-graphite)] selection:bg-[var(--color-olive)] selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center mix-blend-multiply">
        <a href="#" className="text-2xl font-serif font-bold tracking-wider">DOUGH & SOUL</a>
        
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium opacity-70">
          <a href="#concept" className="hover:text-[var(--color-olive)] transition-colors">Традиции</a>
          <a href="#ingredients" className="hover:text-[var(--color-olive)] transition-colors">Ингредиенты</a>
          <a href="#menu" className="hover:text-[var(--color-olive)] transition-colors">Меню</a>
          <a href="#contact" className="hover:text-[var(--color-olive)] transition-colors">Заказать</a>
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-[var(--color-sand)] z-40 flex flex-col items-center justify-center gap-8 text-xl font-serif"
        >
          <a href="#concept" onClick={() => setIsMenuOpen(false)}>Традиции</a>
          <a href="#ingredients" onClick={() => setIsMenuOpen(false)}>Ингредиенты</a>
          <a href="#menu" onClick={() => setIsMenuOpen(false)}>Меню</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Заказать</a>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 pt-20 relative">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="max-w-4xl"
        >
          <motion.div variants={fadeIn} className="flex items-center gap-4 mb-6 opacity-60">
            <span className="h-[1px] w-12 bg-[var(--color-graphite)]"></span>
            <span className="text-sm uppercase tracking-[0.2em]">Artisanal Dumplings</span>
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-6xl md:text-8xl lg:text-9xl font-serif font-light leading-[0.9] mb-12">
            Тесто <br/>
            <span className="italic ml-12 md:ml-24">и Душа</span>
          </motion.h1>

          <motion.p variants={fadeIn} className="max-w-md text-lg md:text-xl font-light opacity-80 leading-relaxed ml-2 md:ml-24">
            Тончайшее тесто. Щедрая начинка. Вкус, знакомый с детства, в современном исполнении.
          </motion.p>
        </motion.div>

        {/* Floating Element */}
        <motion.div 
          initial={{ rotate: -15, opacity: 0 }}
          animate={{ rotate: -15, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute right-10 top-1/3 md:right-32 md:top-1/2 w-32 h-32 md:w-48 md:h-48 border-2 border-[var(--color-olive)] rounded-full flex items-center justify-center opacity-80 mix-blend-multiply pointer-events-none"
        >
          <div className="text-center text-[var(--color-olive)]">
            <div className="text-xs uppercase tracking-widest mb-1">100%</div>
            <div className="font-serif text-2xl md:text-4xl italic">Hand<br/>Made</div>
          </div>
        </motion.div>
      </section>

      {/* Concept / Texture Section */}
      <section id="concept" className="py-24 px-6 md:px-20 bg-[#E6E2D6]">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Фактура и Форма</h2>
            <p className="text-lg opacity-80 mb-6 leading-relaxed">
              Мы не используем машинную лепку. Каждый вареник создан теплыми руками наших мастеров. 
              Вы можете заметить легкие следы муки и уникальный "шов" косичкой.
            </p>
            <p className="text-lg opacity-80 mb-8 leading-relaxed">
              Тесто настолько тонкое, что через него слегка просвечивает начинка — будь то спелая вишня или домашний творог.
            </p>
            
            <div className="flex gap-8 mt-12">
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-[var(--color-sand)] flex items-center justify-center border border-[var(--color-graphite)]/10">
                  <ChefHat className="w-6 h-6 opacity-70" />
                </div>
                <span className="text-xs uppercase tracking-widest">Мастера</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-[var(--color-sand)] flex items-center justify-center border border-[var(--color-graphite)]/10">
                  <Heart className="w-6 h-6 opacity-70" />
                </div>
                <span className="text-xs uppercase tracking-widest">Любовь</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] bg-[#F0EFE9] p-8 md:p-12 flex flex-col justify-between shadow-xl rotate-1"
          >
            {/* Abstract representation of dough */}
            <div className="absolute inset-0 border-[1px] border-[var(--color-graphite)]/20 m-4"></div>
            <div className="self-end opacity-40 font-mono text-xs">BATCH: 08-AM</div>
            <div className="flex-1 flex items-center justify-center">
               <div className="w-48 h-48 rounded-full bg-[#FDFBF7] shadow-lg flex items-center justify-center relative overflow-hidden">
                  {/* Flour Texture Pattern */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }}></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-transparent"></div>
                  <span className="font-serif text-4xl opacity-40 mix-blend-multiply z-10 italic">Soft</span>
               </div>
            </div>
            <div className="font-serif italic text-2xl opacity-60">"Как у бабушки"</div>
          </motion.div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section id="ingredients" className="py-24 px-6 md:px-20">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Чистый состав</h2>
          <p className="opacity-70 text-lg">
            Никаких консервантов и усилителей вкуса. Только то, что есть на вашей кухне.
            Мука высшего сорта, фермерские яйца, свежие ягоды и овощи.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Wheat, title: "Мука", desc: "Твердые сорта пшеницы" },
            { icon: Leaf, title: "Начинка", desc: "Фермерские продукты" },
            { icon: Snowflake, title: "Заморозка", desc: "Шоковая технология" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group p-10 border border-[var(--color-graphite)]/10 hover:bg-[var(--color-olive)] hover:text-white transition-all duration-500 cursor-pointer"
            >
              <item.icon className="w-10 h-10 mb-6 stroke-1 group-hover:stroke-white transition-colors" />
              <h3 className="text-2xl font-serif mb-3">{item.title}</h3>
              <p className="opacity-60 group-hover:opacity-90 font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Atmosphere / Serving Section */}
      <section id="menu" className="py-24 px-6 md:px-20 bg-[var(--color-graphite)] text-[var(--color-sand)]">
        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-serif mb-8">Подача</h2>
              <p className="text-xl font-light opacity-80 leading-relaxed">
                Идеальный ужин за 10 минут. Просто бросьте в кипящую воду.
                Подавайте со сметаной, сливочным маслом и свежей зеленью.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-[var(--color-olive)]/20 rounded-sm p-4 flex items-end">
                <span className="text-xs uppercase tracking-widest opacity-50">С вишней</span>
              </div>
              <div className="aspect-square bg-[var(--color-sand)]/10 rounded-sm p-4 flex items-end">
                <span className="text-xs uppercase tracking-widest opacity-50">С картофелем</span>
              </div>
            </div>
          </div>

          <div className="relative h-full min-h-[400px] border border-[var(--color-sand)]/20 p-8 flex items-center justify-center">
            <div className="absolute top-4 right-4 text-xs font-mono opacity-50">FIG. 04 — SERVING</div>
            
            {/* Visual representation of a plate */}
            <div className="relative w-64 h-64 rounded-full bg-[#2a2a2a] border border-[var(--color-sand)]/30 shadow-2xl flex items-center justify-center">
               <div className="absolute inset-4 rounded-full border border-dashed border-[var(--color-sand)]/20"></div>
               
               {/* Dumpling shapes abstract */}
               <div className="absolute top-1/3 left-1/3 w-12 h-8 bg-[var(--color-sand)] rounded-full opacity-90 rotate-45 shadow-lg"></div>
               <div className="absolute top-1/2 left-1/2 w-12 h-8 bg-[var(--color-sand)] rounded-full opacity-90 -rotate-12 shadow-lg"></div>
               <div className="absolute bottom-1/3 right-1/3 w-12 h-8 bg-[var(--color-sand)] rounded-full opacity-90 rotate-12 shadow-lg"></div>

               {/* Steam */}
               <div className="absolute -top-8 left-1/2 w-1 h-12 bg-gradient-to-t from-white/20 to-transparent blur-sm transform -translate-x-1/2"></div>
               
               <div className="absolute bottom-8 right-8 text-[var(--color-sand)] font-serif italic text-2xl z-20 opacity-50">Bon Appétit</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-20 px-6 md:px-20 border-t border-[var(--color-graphite)]/10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <a href="#" className="text-3xl font-serif font-bold tracking-wider mb-6 block">DOUGH & SOUL</a>
            <p className="max-w-xs opacity-60">
              Вареники ручной лепки. Честный состав, богатый вкус.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 text-sm uppercase tracking-widest">
            <div className="flex flex-col gap-4">
              <span className="font-bold opacity-40 mb-2">Socials</span>
              <a href="#" className="hover:text-[var(--color-olive)]">Instagram</a>
              <a href="#" className="hover:text-[var(--color-olive)]">Telegram</a>
              <a href="#" className="hover:text-[var(--color-olive)]">VK</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-bold opacity-40 mb-2">Order</span>
              <a href="#" className="hover:text-[var(--color-olive)]">Delivery</a>
              <a href="#" className="hover:text-[var(--color-olive)]">Pickup</a>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-[var(--color-graphite)]/5 flex justify-between items-center text-xs opacity-40 uppercase tracking-widest">
          <span>© 2024 Dough & Soul</span>
          <span>Handmade Vareniki</span>
        </div>
      </footer>
    </div>
  );
}

