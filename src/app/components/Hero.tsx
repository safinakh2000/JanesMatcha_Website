import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import signImage from 'figma:asset/0154af4c05ea7d27b46784ea72d0f957406f4a35.png';

export function Hero() {
  const floatingAnimation = {
    y: [0, -20, 0],
    rotate: [0, 5, 0, -5, 0],
    transition: {
      y: {
        repeat: Infinity,
        duration: 3,
        ease: "easeInOut"
      },
      rotate: {
        repeat: Infinity,
        duration: 4,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-green-50 to-pink-50 pt-20 pb-12 px-4">
      {/* Decorative blobs */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-green-300/30 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Sparkle decorations */}
        <motion.div
          className="absolute -top-8 left-1/4 text-yellow-400"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut"
          }}
        >
          <Sparkles size={32} fill="currentColor" />
        </motion.div>
        <motion.div
          className="absolute top-0 right-1/4 text-pink-400"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -180, -360],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
            delay: 0.5
          }}
        >
          <Sparkles size={24} fill="currentColor" />
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.2
          }}
          className="mb-12"
        >
          <h1 className="text-7xl md:text-9xl text-green-700 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            jane's matcha
          </h1>
          <motion.p
            className="text-2xl md:text-3xl text-green-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
          >
            hand-whisked matchas, teas + handmade ceramics ✨
          </motion.p>
        </motion.div>

        {/* Floating sign image */}
        <motion.div
          className="max-w-2xl mx-auto mb-12"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 20,
            delay: 0.3
          }}
        >
          <motion.img
            src={signImage}
            alt="Jane's Matcha Sign"
            className="w-full rounded-3xl shadow-2xl"
            animate={floatingAnimation}
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 100 }}
        >
          <motion.button
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-green-500 text-white text-xl rounded-full shadow-lg"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            whileHover={{
              scale: 1.1,
              rotate: [0, -5, 5, -5, 0],
              transition: { duration: 0.5 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            🍵 see the menu
          </motion.button>
          <motion.a
            href="https://www.instagram.com/janesmatcha/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-pink-400 text-white text-xl rounded-full shadow-lg"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            whileHover={{
              scale: 1.1,
              rotate: [0, 5, -5, 5, 0],
              transition: { duration: 0.5 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            💚 follow us
          </motion.a>
        </motion.div>

        {/* Location info */}
        <motion.div
          className="mt-12 text-green-700 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{ fontFamily: 'Comic Sans MS, cursive' }}
        >
          <p>📍 351 Palisade Ave, Jersey City</p>
          <p>🧡 Thu + Fri: 7am-1pm</p>
          <p>💛 Sat: 8am-1pm</p>
        </motion.div>
      </div>
    </section>
  );
}
