import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { MapPin, Clock, Instagram, Heart } from 'lucide-react';
import drinksSign from 'figma:asset/3be0487cbe2f26c29e9b00f55d05056e91362b0d.png';

export function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const infoCards = [
    {
      icon: MapPin,
      title: 'find us',
      content: '351 Palisade Ave',
      subContent: 'Jersey City, NJ',
      emoji: '📍',
      color: 'from-green-400 to-green-500'
    },
    {
      icon: Clock,
      title: 'hours',
      content: 'Thu + Fri: 7am-1pm',
      subContent: 'Sat: 8am-1pm',
      emoji: '🧡',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      icon: Instagram,
      title: '@janesmatcha',
      content: 'tag us in your pics!',
      subContent: '3,679 matcha lovers 💚',
      emoji: '📸',
      color: 'from-pink-400 to-pink-500'
    }
  ];

  return (
    <section id="visit" ref={ref} className="py-24 px-4 md:px-8 bg-gradient-to-br from-pink-50 via-yellow-50 to-green-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <motion.div
        className="absolute top-20 left-0 w-64 h-64 bg-green-300/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-0 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.4, 1],
          x: [0, -50, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: "easeInOut"
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ scale: 0, rotate: -10 }}
          animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -10 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <h2 className="text-6xl md:text-7xl text-green-700 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            come visit us! ✨
          </h2>
          <p className="text-2xl text-green-600" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            weekly pop-up at @thealpsjc
          </p>
        </motion.div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {infoCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -10 }}
              animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -10 }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                delay: index * 0.1 
              }}
              whileHover={{
                scale: 1.05,
                rotate: [0, -3, 3, -3, 0],
                y: -10,
                transition: { duration: 0.5 }
              }}
              className={`bg-gradient-to-br ${card.color} p-8 rounded-3xl shadow-xl text-white text-center`}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{
                  rotate: [0, 10, -10, 10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut",
                  delay: index * 0.3
                }}
              >
                {card.emoji}
              </motion.div>
              <h3 className="text-3xl mb-3" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                {card.title}
              </h3>
              <p className="text-xl mb-1">{card.content}</p>
              <p className="text-lg opacity-90">{card.subContent}</p>
            </motion.div>
          ))}
        </div>

        {/* Featured Image */}
        <motion.div
          className="max-w-4xl mx-auto mb-12"
          initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
          animate={isInView ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0.8, opacity: 0, rotate: -5 }}
          transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.3 }}
        >
          <motion.img
            src={drinksSign}
            alt="Jane's Matcha"
            className="w-full rounded-3xl shadow-2xl"
            whileHover={{ 
              scale: 1.02,
              rotate: 2,
              transition: { type: "spring", stiffness: 300 }
            }}
          />
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center bg-white p-12 rounded-3xl shadow-2xl max-w-3xl mx-auto border-4 border-green-300"
          initial={{ scale: 0, rotate: -10 }}
          animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -10 }}
          transition={{ type: "spring", stiffness: 150, delay: 0.5 }}
          whileHover={{
            scale: 1.02,
            rotate: [0, -1, 1, -1, 0],
            transition: { duration: 0.5 }
          }}
        >
          <h3 className="text-4xl text-green-700 mb-6" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            follow our journey! 💚
          </h3>
          <p className="text-xl text-gray-700 mb-8">
            stay updated on our latest creations, pop-up locations, and matcha magic
          </p>
          <motion.a
            href="https://www.instagram.com/janesmatcha/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gradient-to-r from-pink-400 to-pink-500 text-white text-2xl rounded-full shadow-lg"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            whileHover={{
              scale: 1.1,
              rotate: [0, -5, 5, -5, 0],
              transition: { duration: 0.5 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            @janesmatcha ✨
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
