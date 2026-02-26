import React from "react";
import { motion } from "framer-motion";
import {
  CalendarHeart,
  MessageCircleHeart,
  HeartHandshake,
  MoonStar,
  Camera,
} from "lucide-react";

const memories = [
  {
    id: 1,
    title: "The day we met",
    description:
      "The moment our eyes met, I knew there was something magical about you. My heart skipped a beat.",
    icon: CalendarHeart,
    date: "Our Beginning",
    color: "from-pink-400 to-romantic-500",
  },
  {
    id: 2,
    title: "Our first long conversation",
    description:
      "Hours flew by like seconds. We talked about everything and nothing, and I didn't want it to end.",
    icon: MessageCircleHeart,
    date: "The Connection",
    color: "from-purple-400 to-purple-600",
  },
  {
    id: 3,
    title: "Our first fight & patch-up",
    description:
      "We argued, but we also learned that our love is stronger than any disagreement. The makeup was so sweet.",
    icon: HeartHandshake,
    date: "Growing Stronger",
    color: "from-orange-400 to-red-500",
  },
  {
    id: 4,
    title: "Special late-night talks",
    description:
      "Whispering in the dark, sharing secrets, sleepy voices... those are the moments I cherish the most.",
    icon: MoonStar,
    date: "Midnight Magic",
    color: "from-indigo-400 to-blue-600",
  },
  {
    id: 5,
    title: "Countless cute moments",
    description:
      "Every small gesture, every stolen glance, every random forehead kiss makes my world beautiful.",
    icon: Camera,
    date: "Forever Memories",
    color: "from-teal-400 to-emerald-500",
  },
];

const Memories = () => {
  return (
    <section className="w-full min-h-screen py-24 px-4 bg-romantic-50 relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-20 right-[-5%] w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-xl opacity-60"></div>
      <div className="absolute bottom-20 left-[-5%] w-80 h-80 bg-romantic-200 rounded-full mix-blend-overlay filter blur-2xl opacity-40"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4 drop-shadow-sm">
            Our Beautiful Journey
          </h2>
          <p className="font-script text-2xl md:text-3xl text-romantic-500">
            Every moment with you is a treasure
          </p>
        </motion.div>

        <div className="relative timeline">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={`mb-12 md:mb-24 flex justify-between items-center w-full ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Spacer for alternating layout on desktop */}
              <div className="hidden md:block w-5/12"></div>

              {/* Timeline Center Node */}
              <div className="z-20 hidden md:flex items-center justify-center w-12 h-12 bg-white rounded-full border-4 border-romantic-300 shadow-[0_0_15px_rgba(255,92,119,0.5)]">
                <div className="w-3 h-3 bg-romantic-500 rounded-full"></div>
              </div>

              {/* Memory Card */}
              <div className="w-full md:w-5/12 bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-romantic-100 relative group overflow-hidden hover:shadow-[0_0_30px_rgba(255,92,119,0.3)] transition-all duration-300">
                <div
                  className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${memory.color}`}
                ></div>

                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-sm font-bold tracking-wider text-gray-500 uppercase">
                    {memory.date}
                  </span>
                  <div
                    className={`p-2 rounded-full bg-gradient-to-r ${memory.color} text-white shadow-md group-hover:scale-110 transition-transform`}
                  >
                    <memory.icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-serif text-2xl text-gray-800 mb-3">
                  {memory.title}
                </h3>
                <p className="font-sans text-gray-600 leading-relaxed text-lg">
                  {memory.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Memories;
