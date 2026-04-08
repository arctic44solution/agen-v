import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ArcticAnimationWithVideoMask = ({ onComplete }) => {
  const [showVideo, setShowVideo] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowVideo(false), 3000);
    const fade = setTimeout(() => setFadeOut(true), 4000);
    const done = setTimeout(() => onComplete?.(), 4800);
    return () => { clearTimeout(timer); clearTimeout(fade); clearTimeout(done); };
  }, []);

  return (
    <div style={{ ...containerStyle, opacity: fadeOut ? 0 : 1, transition: 'opacity 0.8s ease', pointerEvents: fadeOut ? 'none' : 'all' }}>
      <motion.div style={wrapperStyle} initial="initial" animate="animate">
        
        {/* A අකුරේ හැඩයට කැපූ වීඩියෝ කොටස */}
        <motion.div variants={aVariants} style={aContainerStyle}>
          
          {/* වීඩියෝ එක - මෙය පෙනෙන්නේ A අකුරේ හැඩය ඇතුළේ පමණි */}
          <motion.div 
            animate={{ opacity: showVideo ? 1 : 0 }}
            transition={{ duration: 2 }}
            style={videoMaskStyle}
          >
            <video autoPlay muted loop playsInline style={videoStyle}>
              <source src="/assets/videos/intro.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* වීඩියෝ එක නැති වූ පසු පෙනෙන තද පැහැති A අකුර */}
          <span style={aTextStyle}>A</span>
        </motion.div>

        {/* ඉතිරි අකුරු පෙළ (RCTIC 44) */}
        <motion.span variants={textVariants} style={rcticTextStyle}>
          RCTIC 44
        </motion.span>
      </motion.div>
    </div>
  );
};

// --- Animations ---

const aVariants = {
  initial: { scale: 100, x: "50%", opacity: 0 },
  animate: { 
    scale: 1, 
    x: 0, 
    opacity: 1,
    transition: {
      scale: { duration: 2.5, ease: [0.6, 0.01, -0.05, 0.9] },
      x: { delay: 2.8, duration: 0.8, ease: "easeInOut" },
      opacity: { duration: 0.5 }
    }
  }
};

const textVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { 
    opacity: 1, 
    x: 0, 
    transition: { delay: 3.2, duration: 0.8 } 
  }
};

// --- Styles ---

const containerStyle = {
  height: '100vh', width: '100vw', display: 'flex',
  justifyContent: 'center', alignItems: 'center',
  backgroundColor: '#000000', overflow: 'hidden',
};

const wrapperStyle = { display: 'flex', alignItems: 'center', position: 'relative' };

const aContainerStyle = {
  position: 'relative', width: 'clamp(60px, 18vw, 130px)', height: 'clamp(60px, 18vw, 130px)',
  display: 'flex', justifyContent: 'center', alignItems: 'center',
};

// මේකෙන් තමයි වීඩියෝ එක A අකුරේ හැඩයට කපන්නේ
const videoMaskStyle = {
  position: 'absolute', top: 0, left: 0, width: '100%', height: '105%',
  backgroundColor: '#ffffff',
  // 'A' අකුරේ හැඩයට clip කිරීම (මෙහි path එක ඔබේ font එක අනුව වෙනස් විය හැක)
  clipPath: 'polygon(50% 0%, 0% 100%, 30% 100%, 42% 70%, 55% 70%, 70% 100%, 100% 100%)',
  zIndex: 2,
};

const videoStyle = { width: '100%', height: '100%', objectFit: 'cover' };

const aTextStyle = {
  fontSize: 'clamp(50px, 15vw, 110px)', fontWeight: '900', fontFamily: 'Arial Black, sans-serif',
  color: '#ffffff', position: 'absolute', zIndex: 1,
};

const rcticTextStyle = {
  fontSize: 'clamp(50px, 15vw, 110px)', fontWeight: '900', fontFamily: 'Arial Black, sans-serif',
  marginLeft: 'clamp(-7px, -2vw, -15px)', color: '#ffffff', whiteSpace: 'nowrap',
};

export default ArcticAnimationWithVideoMask;