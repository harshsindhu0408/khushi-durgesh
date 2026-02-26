import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { Heart } from "lucide-react";

const FinalSection = () => {
  const [showModal, setShowModal] = useState(false);
  const [runConfetti, setRunConfetti] = useState(false);
  // Optional: useWindowSize for confetti to cover full screen accurately,
  // but we can just use 100vw and 100vh if react-use is not installed. Let's just use simple fixed sizes or window dimensions.
  const w = typeof window !== "undefined" ? window.innerWidth : 1200;
  const h = typeof window !== "undefined" ? window.innerHeight : 800;

  const handleButtonClick = () => {
    setShowModal(true);
    setRunConfetti(true);

    // Stop confetti from continuously spawning after some time
    setTimeout(() => {
      setRunConfetti(false);
    }, 6000);
  };

  return (
    <section className="w-full min-h-screen py-24 px-4 bg-gradient-to-t from-romantic-900 to-romantic-600 relative flex flex-col items-center justify-center overflow-hidden">
      {/* Background radial gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_60%)] pointer-events-none"></div>

      <AnimatePresence>
        {runConfetti && (
          <Confetti
            width={w}
            height={h}
            recycle={true}
            numberOfPieces={400}
            gravity={0.15}
            colors={["#ffc2cc", "#ff2449", "#ffffff", "#ff99a8", "#f0002b"]}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              zIndex: 100,
              pointerEvents: "none",
            }}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, type: "spring", bounce: 0.5 }}
        className="text-center z-10 w-full"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <Heart className="w-24 h-24 md:w-32 md:h-32 text-white fill-white mx-auto mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
        </motion.div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl text-white font-bold mb-12 drop-shadow-xl tracking-tight">
          I Love You Guddu <br className="md:hidden" />
          <span className="text-romantic-200">Forever</span> ❤️
        </h1>

        <motion.button
          onClick={handleButtonClick}
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 0px 30px rgba(255, 255, 255, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          className="px-8 md:px-12 py-5 bg-white text-romantic-700 rounded-full font-sans font-bold text-lg md:text-xl shadow-[0_10px_25px_rgba(0,0,0,0.3)] hover:bg-romantic-50 transition-colors uppercase tracking-widest border border-romantic-200"
        >
          Will You Stay With Me Forever?
        </motion.button>
      </motion.div>

      {/* Modal Popup */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] p-10 md:p-14 max-w-lg w-full text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-romantic-100 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-romantic-100 rounded-full blur-xl opacity-50"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-100 rounded-full blur-xl opacity-50"></div>

              <Heart className="w-16 h-16 text-romantic-500 fill-romantic-500 mx-auto mb-6 drop-shadow-[0_0_10px_rgba(255,36,73,0.5)] animate-pulse" />

              <h3 className="font-serif text-3xl md:text-5xl text-gray-900 mb-6 leading-tight">
                You are stuck with me for life 😘
              </h3>

              <p className="font-sans text-xl text-gray-600 font-light mb-8">
                No refunds. No exchanges. You're mine forever! Let's build our
                beautiful future together.
              </p>

              <motion.button
                onClick={() => setShowModal(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-romantic-500 to-purple-500 text-white rounded-full font-sans font-medium text-lg w-full shadow-lg"
              >
                I Promise I Will ❤️
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FinalSection;
