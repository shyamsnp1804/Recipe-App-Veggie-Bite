import React from 'react';
import { FaLeaf, FaUtensils, FaSmile, FaGlobe } from 'react-icons/fa';
import { motion } from 'framer-motion';

const featuredRecipes = [
  {
    title: "Fresh Salads",
    desc: "Crisp, colorful, and packed with nutrients.",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Hearty Soups",
    desc: "Warm up with comforting soup recipes.",
    img: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Wholesome Breakfasts",
    desc: "Start your day with energy and flavor.",
    img: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Delightful Desserts",
    desc: "Sweet treats to satisfy your cravings.",
    img: "https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&fit=crop&w=400&q=80"
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Home = () => {
  return (
    <div className="bg-amber-50 min-h-screen text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="bg-[url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center h-[80vh] flex items-center justify-center">
        <motion.div
          className="bg-white/80 p-10 rounded-xl shadow-xl text-center max-w-2xl"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-amber-700">Wake Up Early, Eat Fresh & Healthy</h1>
          <p className="text-md md:text-lg mt-4 text-gray-600">
            Discover vibrant, nutritious vegetarian recipes crafted to energize your day and bring joy to every meal.
          </p>
        </motion.div>
      </section>

      {/* Category Highlights */}
      <section className="py-12 px-6 text-center">
        <h2 className="text-3xl font-bold text-amber-700 mb-6">Why Go Vegetarian?</h2>
        <motion.div
          className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {[FaLeaf, FaUtensils, FaSmile, FaGlobe].map((Icon, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
              variants={fadeUp}
            >
              <Icon className="text-4xl mx-auto mb-4 text-amber-600" />
              <h3 className="font-semibold text-lg">
                {["Healthy Living", "Delicious Recipes", "Feel Good", "Planet Friendly"][index]}
              </h3>
              <p className="text-sm text-gray-600">
                {[
                  "Naturally rich in nutrients and fiber.",
                  "Tasty meals from breakfast to dessert.",
                  "Better digestion, mood, and energy.",
                  "Reduce carbon footprint and save water."
                ][index]}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Featured Recipes */}
      <section className="py-12 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center text-amber-700 mb-10">Featured Recipes</h2>
        <motion.div
          className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {featuredRecipes.map((item, index) => (
            <motion.div
              key={index}
              className="bg-amber-100 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition"
              variants={fadeUp}
            >
              <img src={item.img} alt={item.title} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-amber-800">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
