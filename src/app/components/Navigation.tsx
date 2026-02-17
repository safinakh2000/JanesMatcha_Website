import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-sm shadow-lg' 
            : 'bg-gradient-to-b from-white/80 to-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-3xl cursor-pointer text-green-700"
              style={{ fontFamily: 'Comic Sans MS, cursive' }}
              whileHover={{ 
                scale: 1.1,
                rotate: [0, -5, 5, -5, 0],
                transition: { duration: 0.5 }
              }}
              whileTap={{ scale: 0.9 }}
            >
              jane's matcha 🍵
            </motion.button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              {['menu', 'visit'].map((item, index) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-xl text-green-700 px-4 py-2 rounded-full hover:bg-green-100 transition-colors"
                  style={{ fontFamily: 'Comic Sans MS, cursive' }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    y: -3,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.button>
              ))}
              <motion.a
                href="https://www.instagram.com/janesmatcha/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-pink-400 text-white rounded-full shadow-lg text-xl"
                style={{ fontFamily: 'Comic Sans MS, cursive' }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  delay: 0.3,
                  type: "spring",
                  stiffness: 200
                }}
                whileHover={{ 
                  scale: 1.1,
                  rotate: [0, -5, 5, -5, 0],
                  transition: { duration: 0.5 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                follow us 💚
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden text-green-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 bg-gradient-to-br from-green-400 via-yellow-300 to-pink-400 z-40 md:hidden"
        initial={{ x: '100%' }}
        animate={{ x: isMobileMenuOpen ? 0 : '100%' }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex flex-col items-center justify-center h-full text-white space-y-8">
          {['menu', 'visit'].map((item, index) => (
            <motion.button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-5xl capitalize"
              style={{ fontFamily: 'Comic Sans MS, cursive' }}
              initial={{ opacity: 0, x: 50 }}
              animate={{ 
                opacity: isMobileMenuOpen ? 1 : 0, 
                x: isMobileMenuOpen ? 0 : 50 
              }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 200
              }}
              whileHover={{ 
                scale: 1.1,
                rotate: [0, -3, 3, -3, 0],
                transition: { duration: 0.5 }
              }}
            >
              {item} {item === 'menu' ? '🍵' : '📍'}
            </motion.button>
          ))}
          <motion.a
            href="https://www.instagram.com/janesmatcha/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-5xl"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ 
              opacity: isMobileMenuOpen ? 1 : 0, 
              x: isMobileMenuOpen ? 0 : 50 
            }}
            transition={{ 
              delay: 0.2,
              type: "spring",
              stiffness: 200
            }}
            whileHover={{ 
              scale: 1.1,
              rotate: [0, 3, -3, 3, 0],
              transition: { duration: 0.5 }
            }}
          >
            follow us 💚
          </motion.a>
        </div>
      </motion.div>
    </>
  );
}
