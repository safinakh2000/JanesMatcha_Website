import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import drinksImage from 'figma:asset/396d871c7d5baef2d93cbf7d63c4da4f1370117c.png';
import cookiesImage from 'figma:asset/47ae00c81b8fd6071b1678c9b66c1fe7d070312f.png';
import loafCakeImage from 'figma:asset/eddba9315caf9c16947e0d795b0bef1e1e316869.png';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  emoji?: string;
}

const essentials: MenuItem[] = [
  { name: 'plain jane', description: 'matcha + water', price: '$6', emoji: '🍵' },
  { name: 'matcha latte', description: 'matcha + milk', price: '$7', emoji: '💚' },
  { name: 'hojicha latte', description: 'roasted green tea powder', price: '$7', emoji: '🤎' },
];

const specials: MenuItem[] = [
  { 
    name: 'honeycomb latte', 
    description: 'matcha or hojicha + fresh honey, honeycomb + oatmilk or non-dairy', 
    price: '$8.50',
    emoji: '🍯'
  },
  { 
    name: 'cream top latte', 
    description: 'matcha or hojicha + rich + creamy oat foam', 
    price: '$8',
    emoji: '☁️'
  },
  { 
    name: "coco's way latte", 
    description: 'matcha or hojicha + milk + house-made strawberry puree', 
    price: '$8',
    emoji: '🍓'
  },
];

const noCaffeine: MenuItem[] = [
  { 
    name: 'strawberry milk', 
    description: 'house-made strawberry puree + milk', 
    price: '$5',
    emoji: '🍓'
  },
];

const treats: MenuItem[] = [
  { name: 'matcha cookies', description: 'fresh baked daily', price: '$5', emoji: '🍪' },
  { name: 'loaf cake', description: 'matcha, strawberry, vanilla swirl', price: '$5', emoji: '🍰' },
];

const addOns = [
  { name: 'Cold Foam', detail: 'original', price: '+$1', emoji: '☁️' },
  { name: 'Fruit Puree', detail: 'house-made', price: '+$1', emoji: '🍓' },
];

const matchaOptions = [
  { name: 'Uji', detail: 'default', price: '$0', emoji: '🍵' },
  { name: 'Premium Kyoto', detail: 'upgrade', price: '+$1', emoji: '⭐' },
  { name: 'Stronger Matcha', detail: '6g', price: '+$2', emoji: '💪' },
];

const milkOptions = [
  { name: 'Oat Milk', emoji: '🌾' },
  { name: 'Whole Milk', emoji: '🥛' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    }
  }
};

const item = {
  hidden: { scale: 0, rotate: -10 },
  show: { 
    scale: 1, 
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15
    }
  }
};

export function Menu() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" ref={ref} className="py-24 px-4 md:px-8 bg-gradient-to-br from-green-50 via-yellow-50 to-green-100 relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        className="absolute top-10 right-10 w-32 h-32 bg-pink-300/30 rounded-full blur-2xl"
        animate={{
          scale: [1, 1.5, 1],
          x: [0, 20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "easeInOut"
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Menu Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ scale: 0, rotate: -10 }}
          animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -10 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <h2 className="text-6xl md:text-7xl text-green-700 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            our menu ✨
          </h2>
          <p className="text-xl text-green-600" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            handcrafted with love every day
          </p>
        </motion.div>

        {/* Essentials */}
        <div className="mb-16">
          <motion.h3
            className="text-4xl md:text-5xl text-green-700 mb-8 text-center"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            essentials 🍵
          </motion.h3>
          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="grid md:grid-cols-3 gap-6"
          >
            {essentials.map((drink, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-white p-8 rounded-3xl shadow-lg border-4 border-green-300"
                whileHover={{
                  scale: 1.05,
                  rotate: [0, -2, 2, -2, 0],
                  y: -10,
                  transition: { duration: 0.4 }
                }}
              >
                <div className="text-5xl mb-3 text-center">{drink.emoji}</div>
                <h4 className="text-2xl text-green-700 mb-2 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {drink.name}
                </h4>
                <p className="text-gray-600 text-center mb-3 text-sm">{drink.description}</p>
                <p className="text-2xl text-green-600 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {drink.price}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Specials */}
        <div className="mb-16">
          <motion.h3
            className="text-4xl md:text-5xl text-pink-600 mb-8 text-center"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            specials ⭐
          </motion.h3>
          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="grid md:grid-cols-3 gap-6"
          >
            {specials.map((drink, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-gradient-to-br from-pink-50 to-yellow-50 p-8 rounded-3xl shadow-lg border-4 border-pink-300"
                whileHover={{
                  scale: 1.05,
                  rotate: [0, 2, -2, 2, 0],
                  y: -10,
                  transition: { duration: 0.4 }
                }}
              >
                <div className="text-5xl mb-3 text-center">{drink.emoji}</div>
                <h4 className="text-2xl text-pink-700 mb-2 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {drink.name}
                </h4>
                <p className="text-gray-600 text-center mb-3 text-sm">{drink.description}</p>
                <p className="text-2xl text-pink-600 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {drink.price}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* No Caffeine */}
        <div className="mb-16">
          <motion.h3
            className="text-4xl md:text-5xl text-pink-500 mb-8 text-center"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            no caffeine 😴
          </motion.h3>
          <motion.div
            className="flex justify-center"
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
          >
            {noCaffeine.map((drink, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-gradient-to-br from-pink-100 to-red-50 p-8 rounded-3xl shadow-lg border-4 border-pink-400 max-w-sm"
                whileHover={{
                  scale: 1.05,
                  rotate: [0, -3, 3, -3, 0],
                  y: -10,
                  transition: { duration: 0.4 }
                }}
              >
                <div className="text-5xl mb-3 text-center">{drink.emoji}</div>
                <h4 className="text-2xl text-pink-700 mb-2 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {drink.name}
                </h4>
                <p className="text-gray-600 text-center mb-3 text-sm">{drink.description}</p>
                <p className="text-2xl text-pink-600 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {drink.price}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Drinks Image */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={isInView ? { scale: 1, opacity: 1, y: 0 } : { scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
        >
          <motion.img
            src={drinksImage}
            alt="Jane's Matcha Drinks"
            className="w-full rounded-3xl shadow-2xl"
            whileHover={{ 
              scale: 1.02,
              rotate: -1,
              transition: { type: "spring", stiffness: 300 }
            }}
          />
        </motion.div>

        {/* Add-ons & Options Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Add-ons */}
          <motion.div
            className="bg-white p-8 rounded-3xl shadow-lg border-4 border-yellow-300"
            initial={{ scale: 0, rotate: -5 }}
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -5 }}
            transition={{ type: "spring", stiffness: 150, delay: 0.4 }}
            whileHover={{
              scale: 1.02,
              rotate: [0, -1, 1, -1, 0],
              transition: { duration: 0.5 }
            }}
          >
            <h4 className="text-3xl text-yellow-700 mb-6 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              add-ons 💖
            </h4>
            <div className="space-y-4">
              {addOns.map((addon, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-4 bg-yellow-50 rounded-2xl"
                  initial={{ x: -20, opacity: 0 }}
                  animate={isInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{addon.emoji}</span>
                    <div>
                      <p className="text-lg text-gray-800" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                        {addon.name}
                      </p>
                      <p className="text-sm text-gray-500">{addon.detail}</p>
                    </div>
                  </div>
                  <span className="text-xl text-yellow-700" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                    {addon.price}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Matcha Options */}
          <motion.div
            className="bg-white p-8 rounded-3xl shadow-lg border-4 border-green-300"
            initial={{ scale: 0, rotate: 5 }}
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: 5 }}
            transition={{ type: "spring", stiffness: 150, delay: 0.4 }}
            whileHover={{
              scale: 1.02,
              rotate: [0, 1, -1, 1, 0],
              transition: { duration: 0.5 }
            }}
          >
            <h4 className="text-3xl text-green-700 mb-6 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              matcha options 🍵
            </h4>
            <div className="space-y-4">
              {matchaOptions.map((option, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-4 bg-green-50 rounded-2xl"
                  initial={{ x: 20, opacity: 0 }}
                  animate={isInView ? { x: 0, opacity: 1 } : { x: 20, opacity: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{option.emoji}</span>
                    <div>
                      <p className="text-lg text-gray-800" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                        {option.name}
                      </p>
                      <p className="text-sm text-gray-500">{option.detail}</p>
                    </div>
                  </div>
                  <span className="text-xl text-green-700" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                    {option.price}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Milk Options */}
        <motion.div
          className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-3xl shadow-lg border-4 border-blue-300 max-w-md mx-auto mb-16"
          initial={{ scale: 0, rotate: -10 }}
          animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -10 }}
          transition={{ type: "spring", stiffness: 150, delay: 0.5 }}
          whileHover={{
            scale: 1.05,
            rotate: [0, -2, 2, -2, 0],
            transition: { duration: 0.5 }
          }}
        >
          <h4 className="text-3xl text-blue-700 mb-6 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            milk options 🥛
          </h4>
          <div className="space-y-4">
            {milkOptions.map((milk, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-center gap-3 p-4 bg-white rounded-2xl"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ type: "spring", delay: 0.6 + index * 0.1 }}
              >
                <span className="text-3xl">{milk.emoji}</span>
                <p className="text-xl text-gray-800" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {milk.name}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Treats */}
        <div className="mb-12">
          <motion.h3
            className="text-4xl md:text-5xl text-amber-700 mb-8 text-center"
            style={{ fontFamily: 'Comic Sans MS, cursive' }}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          >
            sweet treats 🧁
          </motion.h3>
          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {treats.map((treat, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-amber-50 p-8 rounded-3xl shadow-lg border-4 border-amber-300"
                whileHover={{
                  scale: 1.05,
                  rotate: index === 0 ? -3 : 3,
                  y: -10,
                  transition: { duration: 0.4 }
                }}
              >
                <div className="text-6xl mb-3 text-center">{treat.emoji}</div>
                <h4 className="text-2xl text-amber-800 mb-2 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {treat.name}
                </h4>
                <p className="text-gray-600 text-center mb-3">{treat.description}</p>
                <p className="text-2xl text-amber-700 text-center" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  {treat.price}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Treats Images */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
        >
          <motion.div
            whileHover={{ 
              scale: 1.05,
              rotate: -2,
              transition: { type: "spring", stiffness: 300 }
            }}
          >
            <img
              src={cookiesImage}
              alt="Matcha Cookies"
              className="w-full rounded-3xl shadow-xl"
            />
          </motion.div>
          <motion.div
            whileHover={{ 
              scale: 1.05,
              rotate: 2,
              transition: { type: "spring", stiffness: 300 }
            }}
          >
            <img
              src={loafCakeImage}
              alt="Loaf Cake"
              className="w-full rounded-3xl shadow-xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
