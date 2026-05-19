import React from 'react';
import { motion } from 'framer-motion';

export default function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
      {/* Blue Blob */}
      <motion.div
        className="absolute rounded-full mix-blend-multiply filter blur-[120px] opacity-20"
        style={{
          width: '50vw',
          height: '50vw',
          maxWidth: '800px',
          maxHeight: '800px',
          backgroundColor: '#38BDF8', // Brand blue
          top: '-10%',
          left: '-10%',
        }}
        animate={{
          x: ['0vw', '40vw', '-10vw', '20vw', '0vw'],
          y: ['0vh', '30vh', '50vh', '-10vh', '0vh'],
          scale: [1, 1.2, 0.8, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      {/* Purple Blob */}
      <motion.div
        className="absolute rounded-full mix-blend-multiply filter blur-[120px] opacity-20"
        style={{
          width: '45vw',
          height: '45vw',
          maxWidth: '700px',
          maxHeight: '700px',
          backgroundColor: '#6366F1', // Brand purple
          bottom: '-10%',
          right: '-10%',
        }}
        animate={{
          x: ['0vw', '-30vw', '20vw', '-40vw', '0vw'],
          y: ['0vh', '-50vh', '-20vh', '10vh', '0vh'],
          scale: [1, 0.9, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
}
