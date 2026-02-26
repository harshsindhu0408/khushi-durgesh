import React, { useState, useEffect } from "react";
import HeroSection from "./components/HeroSection";
import LoveReasons from "./components/LoveReasons";
import Memories from "./components/Memories";
import LoveLetter from "./components/LoveLetter";
import Promises from "./components/Promises";
import FinalSection from "./components/FinalSection";
import FloatingHearts from "./components/FloatingHearts";
import { Heart, Music, Music2 } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Example placeholder for audio - replace with real audio if desired
  useEffect(() => {
    const audio = document.getElementById("bg-music");
    if (audio) {
      if (isPlaying) {
        audio
          .play()
          .catch((e) => console.log("Audio playback prevented by browser:", e));
      } else {
        audio.pause();
      }
    }
  }, [isPlaying]);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative overflow-x-hidden selection:bg-pink-300 selection:text-pink-900 bg-romantic-50 text-gray-800">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-romantic-300 via-romantic-500 to-purple-500 transform origin-left z-50"
        style={{ scaleX }}
      />

      {/* Background Music Toggle */}
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-all duration-300 hover:scale-110 group focus:outline-none"
        aria-label="Toggle background music"
      >
        {isPlaying ? (
          <Music className="w-6 h-6 text-romantic-500 animate-pulse" />
        ) : (
          <Music2 className="w-6 h-6 text-gray-400 group-hover:text-romantic-400" />
        )}
      </button>

      {/* Hidden Audio Element */}
      <audio id="bg-music" loop preload="auto">
        {/* Replace with a valid beautiful romantic piano cover or similar */}
        <source
          src="https://cdn.pixabay.com/download/audio/2022/02/07/audio_4dc4c38210.mp3?filename=romantic-piano-106560.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Global Background Animations */}
      <FloatingHearts />

      {/* Content Sections */}
      <main className="relative z-10 w-full flex flex-col items-center">
        <HeroSection />
        <LoveReasons />
        <Memories />
        <LoveLetter />
        <Promises />
        <FinalSection />
      </main>

      {/* Footer */}
      <footer className="w-full py-8 text-center bg-white/50 backdrop-blur-sm mt-0 border-t border-romantic-200">
        <p className="font-sans text-romantic-800 flex items-center justify-center gap-2 text-sm md:text-base">
          Made with{" "}
          <Heart className="w-4 h-4 text-romantic-500 fill-current animate-pulse heartbeat" />{" "}
          only for you
        </p>
      </footer>
    </div>
  );
}

export default App;
