import React from "react";
import { motion } from "framer-motion";

const LoveLetter = () => {
  return (
    <section className="w-full min-h-screen py-24 px-4 bg-amber-50 relative flex justify-center items-center">
      {/* Decorative floral/vintage elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[url('https://www.transparenttextures.com/patterns/floral-flourishes.png')] opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[url('https://www.transparenttextures.com/patterns/floral-flourishes.png')] opacity-10"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="max-w-3xl w-full bg-[#fdfbf7] p-8 md:p-16 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-4 border-[#eae0c8] relative group"
        style={{
          boxShadow:
            "0 4px 6px -1px rgba(0,0,0,0.1), 0 24px 38px 3px rgba(0,0,0,0.14), 0 9px 46px 8px rgba(0,0,0,0.12)",
        }}
      >
        {/* Paper texture overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/old-wall.png')]"></div>

        {/* Wax seal decorative circle */}
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-red-700 rounded-full flex items-center justify-center shadow-xl border-2 border-red-800 before:content-[''] before:absolute before:inset-2 before:border before:border-red-900 before:rounded-full">
          <span className="font-serif text-white text-3xl italic font-bold">
            L
          </span>
        </div>

        <div className="relative z-10 font-serif leading-loose text-gray-800 text-lg md:text-xl text-justify tracking-wide space-y-6">
          <p className="font-script text-4xl text-romantic-700 mb-8 mt-4 text-center">
            My Dearest Love,
          </p>

          <p>
            I sit down today with a heart so full that mere words feel
            inadequate. When I look back at the day you walked into my life, I
            couldn't have known that you would turn out to be the greatest
            blessing I've ever received. Every day I wake up with deep gratitude
            in my soul, simply thankful that the universe somehow brought us
            together.
          </p>

          <p>
            You have this infectious, magical desi charm that completely disarms
            me. Whether it's the goofy way you try to make me laugh when I'm
            upset, or the strong, silent way you protect me precisely when I
            need it most, you have become my absolute safe haven. No matter how
            chaotic the world gets, I know that walking into your arms means
            walking home.
          </p>

          <p>
            You are <em>mera pyaar</em>, the anchor of my chaotic life. You
            listen completely to my endless rants, you understand my silence,
            and you look at me like I am magic even when I have messy hair and
            zero makeup. The sheer kindness and selflessness in your eyes make
            me fall for you harder every single day.
          </p>

          <p>
            You don't just love me—you respect me, you support my wildest
            dreams, and you treat my family as your own. That beautiful Indian
            warmth, that deep-rooted respect you carry, it fills me with an
            overwhelming sense of pride to call you mine. You are, without a
            doubt, <em>mera hero</em> in every possible way.
          </p>

          <p>
            We've had our share of silly fights and misunderstandings, but every
            argument only proves to me that what we have is unbreakable. You
            never let go, and neither do I. We fight hard, but we love harder.
            I've realized that I don't just want the easy days with you; I want
            the difficult ones too. I want every season, every mood, every phase
            of you.
          </p>

          <p>
            When I close my eyes and imagine tomorrow, all I see is you by my
            side. I dream of the quiet mornings sharing adrak wali chai, the
            chaotic festive evenings dressing up together, and the sleepy late
            nights where I just rest my head on your chest listening to your
            heartbeat. You are <em>mera future</em>, and nothing makes me
            happier than visualizing us growing old together.
          </p>

          <p>
            I see a life with you—a beautiful, crazy, deeply-in-love marriage
            where we tackle life hand-in-hand. A home filled with our laughter,
            endless memories, and unconditional support. You are the only person
            I want to annoy for the rest of my existence. You are the only one I
            want holding my hand when my hair turns gray.
          </p>

          <p>
            So here is my commitment, my promise, my truth: I am yours,
            completely and irrevocably. Through the highs and the lows, through
            the tears and the smiles, I will stand by you, fiercely loyal and
            forever devoted. I love you beyond words, beyond logic, beyond time
            itself.
          </p>

          <p className="text-right mt-12 mb-4 font-script text-3xl font-bold text-romantic-800">
            Yours forever and always,
            <br />
            <span className="text-2xl font-sans mt-2 inline-block italic font-light text-gray-600">
              Your Khushi
            </span>
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default LoveLetter;
