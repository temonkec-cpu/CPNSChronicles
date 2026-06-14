import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Character3D = ({ characterClass, level }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [direction, setDirection] = useState('down');

  const characterEmojis = {
    warrior: '⚔️',
    mage: '🧙',
    rogue: '🗡️',
    cleric: '⛪',
    ranger: '🏹'
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => ({
        x: prev.x + (Math.random() - 0.5) * 20,
        y: prev.y + (Math.random() - 0.5) * 20
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-96 relative bg-gradient-to-b from-purple-900/20 to-gray-900/50 rounded-lg overflow-hidden border border-purple-500/30">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ x: position.x, y: position.y }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="text-center"
        >
          <div className="text-8xl drop-shadow-lg">{characterEmojis[characterClass]}</div>
          <p className="text-white font-semibold mt-4">Level {level}</p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/50 to-transparent flex items-center justify-center">
        <div className="text-xs text-gray-400">Top-down view • Ragnarok Classic Style</div>
      </div>
    </div>
  );
};

export default Character3D;
