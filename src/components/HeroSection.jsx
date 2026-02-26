import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";

const HeroSection = () => {
  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-romantic-100 via-romantic-50 to-pink-100 px-4">
      {/* Decorative gradient orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-romantic-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
      <div
        className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      ></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10 text-center flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          <Heart className="w-16 h-16 md:w-20 md:h-20 text-romantic-500 fill-romantic-500 mb-6 drop-shadow-[0_0_15px_rgba(255,36,73,0.6)]" />
        </motion.div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 drop-shadow-lg tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-romantic-600 via-romantic-500 to-purple-600">
            I Love You Guddu
          </span>{" "}
          ❤️
        </h1>

        <motion.p
          className="font-sans text-xl md:text-2xl text-gray-700 font-light max-w-2xl px-4 leading-relaxed tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          To the most amazing Guddu in the world.
        </motion.p>

        <motion.button
          onClick={handleScrollDown}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 0px 20px rgba(255, 92, 119, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="mt-12 px-8 py-4 bg-romantic-500 text-white rounded-full font-sans font-medium text-lg flex items-center gap-3 shadow-xl hover:bg-romantic-600 transition-colors"
        >
          Click to Feel My Love
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
