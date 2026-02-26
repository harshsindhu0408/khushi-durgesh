import React from "react";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  Flame,
  Shield,
  HandHeart,
  Sparkles,
} from "lucide-react";

const promises = [
  {
    id: 1,
    title:
      "I promise to stand by you in every storm and celebrate every victory.",
    icon: Shield,
    textColor: "text-blue-500",
    shadowColor: "rgba(59, 130, 246, 0.4)",
  },
  {
    id: 2,
    title:
      "I promise to playfully annoy you forever, but always keep you smiling.",
    icon: Flame,
    textColor: "text-orange-500",
    shadowColor: "rgba(249, 115, 22, 0.4)",
  },
  {
    id: 3,
    title:
      "I promise to fight for us during hard times, and never, ever leave.",
    icon: HeartHandshake,
    textColor: "text-red-500",
    shadowColor: "rgba(239, 68, 68, 0.4)",
  },
  {
    id: 4,
    title:
      "I promise to nurture our relationship, support your goals, and grow with you.",
    icon: HandHeart,
    textColor: "text-green-500",
    shadowColor: "rgba(34, 197, 94, 0.4)",
  },
  {
    id: 5,
    title: "I promise to love you unconditionally, intensely, and endlessly.",
    icon: Sparkles,
    textColor: "text-purple-500",
    shadowColor: "rgba(168, 85, 247, 0.4)",
  },
];

const Promises = () => {
  return (
    <section className="w-full min-h-screen py-24 px-4 bg-gradient-to-br from-pink-50 via-romantic-50 to-white relative flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 z-10"
      >
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-6 drop-shadow-sm inline-block relative">
          My Promises to You
          <svg
            className="absolute w-full h-4 -bottom-2 left-0 text-romantic-400 opacity-60"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
          >
            <path
              d="M0 5 Q 50 15 100 5 L 100 10 L 0 10 Z"
              fill="currentColor"
            ></path>
          </svg>
        </h2>
        <p className="font-sans text-xl text-gray-600 mt-4 max-w-2xl mx-auto px-4 italic">
          "Promises are the uniquely human way of ordering the future, making it
          predictable and reliable to the extent that this is humanly possible."
        </p>
      </motion.div>

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {promises.map((promise, index) => (
          <motion.div
            key={promise.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{
              scale: 1.05,
              rotateZ: index % 2 === 0 ? 2 : -2,
              boxShadow: `0px 15px 30px ${promise.shadowColor}`,
            }}
            className={`bg-white rounded-[2rem] p-8 flex flex-col items-center justify-center text-center shadow-lg border border-gray-100 min-h-[250px] w-full max-w-sm cursor-pointer transition-all duration-300 relative overflow-hidden group ${
              index === promises.length - 1
                ? "md:col-span-2 lg:col-span-1 lg:col-start-2"
                : ""
            }`}
          >
            {/* Soft gradient hover effect background */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>

            <motion.div
              className={`mb-6 p-4 rounded-full bg-gray-50 drop-shadow-md z-10 ${promise.textColor}`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <promise.icon className="w-10 h-10" strokeWidth={1.5} />
            </motion.div>

            <p className="font-serif text-xl md:text-2xl text-gray-800 leading-snug z-10">
              {promise.title}
            </p>

            {/* Heart shape background subtle decoration */}
            <div className="absolute -bottom-8 -right-8 opacity-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="150"
                height="150"
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="none"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Promises;
