import React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  ShieldCheck,
  Smile,
  Star,
  Coffee,
  Moon,
  Sun,
} from "lucide-react";

const reasons = [
  {
    id: 1,
    text: "Your smile makes my day infinitely brighter",
    icon: Smile,
    color: "text-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    id: 2,
    text: "The way you care about me, deeply and purely",
    icon: Heart,
    color: "text-romantic-500",
    bg: "bg-romantic-100",
  },
  {
    id: 3,
    text: "Your incredible strength mixed with kindness",
    icon: Sparkles,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    id: 4,
    text: "How you constantly support and fuel my dreams",
    icon: Star,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    id: 5,
    text: "Your irresistible desi charm that melts my heart 😄",
    icon: Coffee,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    id: 6,
    text: "The way you protect me unconditionally",
    icon: ShieldCheck,
    color: "text-teal-500",
    bg: "bg-teal-50",
  },
  {
    id: 7,
    text: "Your brilliant sense of humor that never fails",
    icon: Sun,
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    id: 8,
    text: "How safe and complete I feel when I'm with you",
    icon: Moon,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const LoveReasons = () => {
  return (
    <section className="w-full min-h-screen py-24 px-4 bg-white relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-gray-900 mb-6 relative inline-block">
            Why I Love You
            <span className="absolute -bottom-4 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-romantic-400 to-transparent"></span>
          </h2>
          <p className="font-script text-2xl md:text-3xl text-romantic-600 mt-6">
            Let me count the ways, mera pyaar...
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{
                y: -10,
                scale: 1.02,
                boxShadow: "0 20px 25px -5px rgba(255, 92, 119, 0.2)",
              }}
              className="bg-white rounded-3xl p-8 border border-romantic-100 shadow-lg relative overflow-hidden group transition-all duration-300 flex flex-col items-center text-center justify-center min-h-[220px]"
            >
              <div
                className={`absolute top-0 left-0 w-full h-1 ${reason.bg} group-hover:h-full transition-all duration-500 ease-in-out opacity-20 -z-10`}
              ></div>

              <div
                className={`p-4 rounded-full ${reason.bg} mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <reason.icon
                  className={`w-8 h-8 ${reason.color}`}
                  strokeWidth={1.5}
                />
              </div>

              <p className="font-sans text-gray-700 text-lg leading-relaxed font-medium">
                {reason.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveReasons;
