import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const FloatingHearts = () => {
  // Generate random hearts only once to avoid re-renders causing them to jump
  const hearts = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // random start horizontal position (vw)
      yStart: Math.random() * 20 + 100, // start slightly below viewport
      size: Math.random() * 15 + 10, // random size between 10px and 25px
      duration: Math.random() * 10 + 10, // float upwards duration 10-20s
      delay: Math.random() * 20, // max 20s delay before starting
      opacity: Math.random() * 0.3 + 0.1, // opacity between 0.1 and 0.4
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-0 text-romantic-300"
          initial={{
            x: `${heart.x}vw`,
            y: `${heart.yStart}vh`,
            scale: 0,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: "-20vh",
            x: [
              `${heart.x}vw`,
              `${heart.x + (Math.random() * 10 - 5)}vw`,
              `${heart.x}vw`,
            ], // sway left/right
            scale: 1,
            opacity: [0, heart.opacity, heart.opacity, 0],
            rotate: [0, 45, -45, 0], // randomish rotation
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Heart size={heart.size} className="fill-current" />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
