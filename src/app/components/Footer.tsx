import { motion } from 'motion/react';
import { Heart, Instagram, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-600 to-green-700 text-white py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        className="absolute top-0 left-10 text-yellow-300 opacity-50"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut"
        }}
      >
        <Sparkles size={40} fill="currentColor" />
      </motion.div>
      <motion.div
        className="absolute bottom-10 right-10 text-pink-300 opacity-50"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -180, -360],
          scale: [1, 1.3, 1]
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
          ease: "easeInOut"
        }}
      >
        <Sparkles size={32} fill="currentColor" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-center md:text-left"
          >
            <h3 className="text-4xl mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              jane's matcha 🍵
            </h3>
            <p className="text-green-100 text-lg">
              hand-whisked matchas, teas + handmade ceramics made with love 💚
            </p>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            className="text-center"
          >
            <h4 className="text-2xl mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              find us 📍
            </h4>
            <p className="text-green-100 text-lg mb-2">351 Palisade Ave</p>
            <p className="text-green-100 text-lg mb-2">Jersey City, NJ</p>
            <p className="text-green-100">Thu-Fri: 7am-1pm</p>
            <p className="text-green-100">Sat: 8am-1pm</p>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="text-center md:text-right"
          >
            <h4 className="text-2xl mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              connect with us 💖
            </h4>
            <motion.a
              href="https://www.instagram.com/janesmatcha/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-pink-400 text-white rounded-full shadow-lg text-xl mb-3"
              style={{ fontFamily: 'Comic Sans MS, cursive' }}
              whileHover={{
                scale: 1.1,
                rotate: [0, -5, 5, -5, 0],
                transition: { duration: 0.5 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram size={24} />
              @janesmatcha
            </motion.a>
            <p className="text-green-100 text-sm">
              tag us for a chance to be featured! ✨
            </p>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          className="border-t-2 border-green-500 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.p
            className="flex items-center justify-center gap-2 text-lg mb-2"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut"
            }}
          >
            made with <Heart size={20} className="text-pink-300" fill="currentColor" /> and matcha
          </motion.p>
          <p className="text-green-200">© 2026 jane's matcha • all rights reserved</p>
        </motion.div>
      </div>
    </footer>
  );
}
