'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayIcon } from '../../utils/icons';

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-video rounded-[2rem] md:rounded-[3rem] overflow-hidden group shadow-2xl"
        >
          {/* Video Background */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            src="/images/GettyImages-1365449405 - Copy.mp4"
            loop
            muted={!isPlaying}
            playsInline
          />

          {/* Overlay Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-700 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}></div>

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 z-10">
            <div className="flex flex-col items-start gap-6">
              {/* Play Button */}
              <motion.button
                onClick={togglePlay}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group/btn transition-all duration-300 hover:bg-accent hover:border-accent"
              >
                <div className={`${isPlaying ? 'hidden' : 'block'} ml-1`}>
                   <PlayIcon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <div className={`${isPlaying ? 'block' : 'hidden'}`}>
                  {/* Simple Pause Icon */}
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-6 md:h-8 bg-white rounded-full"></div>
                    <div className="w-1.5 h-6 md:h-8 bg-white rounded-full"></div>
                  </div>
                </div>
              </motion.button>

              <div className="max-w-2xl">
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="text-3xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white mb-4 tracking-tight"
                >
                  Watch the <span className="underline decoration-accent underline-offset-8">Standard</span> in action
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-white/80 text-base md:text-xl font-medium max-w-lg leading-relaxed"
                >
                  A short film on how we provide the certainty required to live and lead fearlessly.
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
