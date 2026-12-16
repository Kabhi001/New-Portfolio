import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './TerminalBootSequence.css';

const TypingAnimation = ({ text, delay, onComplete, className = '' }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let timeout;
    let charIndex = 0;

    const startTyping = () => {
      timeout = setInterval(() => {
        setDisplayedText(prev => text.slice(0, prev.length + 1));
        charIndex++;
        if (charIndex >= text.length) {
          clearInterval(timeout);
          if (onComplete) setTimeout(onComplete, 300);
        }
      }, 40); // Typing speed
    };

    const initialDelay = setTimeout(startTyping, delay * 1000);

    return () => {
      clearInterval(timeout);
      clearTimeout(initialDelay);
    };
  }, [text, delay, onComplete]);

  return <span className={className}>{displayedText}</span>;
};

const TerminalBootSequence = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const runSequence = async () => {
      // Step 0: type the command
      await new Promise(r => setTimeout(r, 1800));
      setStep(1); // checks 1-4
      await new Promise(r => setTimeout(r, 600));
      setStep(2); // checks 5-8
      await new Promise(r => setTimeout(r, 800));
      setStep(3); // info
      await new Promise(r => setTimeout(r, 600));
      setStep(4); // success typing
      await new Promise(r => setTimeout(r, 1600));
      setStep(5); // final typing
      await new Promise(r => setTimeout(r, 1800));
      setStep(6); // trigger fade out
      await new Promise(r => setTimeout(r, 1000)); // fade animation duration
      onComplete();
    };
    runSequence();
  }, [onComplete]);

  const checkAnimation = {
    initial: { opacity: 0, y: 5 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <AnimatePresence>
      {step < 6 && (
        <motion.div 
          className="terminal-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(5px)' }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="terminal-title">bash</div>
            </div>
            <div className="terminal-body">
              <div className="terminal-line">
                <TypingAnimation text="> pnpm dlx shadcn@latest init" delay={0.3} />
              </div>
              
              {step >= 1 && (
                <motion.div initial="initial" animate="animate" variants={{ animate: { transition: { staggerChildren: 0.1 } } }} className="terminal-checks">
                  <motion.div variants={checkAnimation} className="terminal-line text-green">✔ Preflight checks.</motion.div>
                  <motion.div variants={checkAnimation} className="terminal-line text-green">✔ Verifying framework. Found React.</motion.div>
                  <motion.div variants={checkAnimation} className="terminal-line text-green">✔ Validating CSS.</motion.div>
                  <motion.div variants={checkAnimation} className="terminal-line text-green">✔ Validating import alias.</motion.div>
                </motion.div>
              )}

              {step >= 2 && (
                <motion.div initial="initial" animate="animate" variants={{ animate: { transition: { staggerChildren: 0.1 } } }} className="terminal-checks">
                  <motion.div variants={checkAnimation} className="terminal-line text-green">✔ Writing components.json.</motion.div>
                  <motion.div variants={checkAnimation} className="terminal-line text-green">✔ Checking registry.</motion.div>
                  <motion.div variants={checkAnimation} className="terminal-line text-green">✔ Updating config.</motion.div>
                  <motion.div variants={checkAnimation} className="terminal-line text-green">✔ Installing dependencies.</motion.div>
                </motion.div>
              )}

              {step >= 3 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="terminal-checks">
                  <div className="terminal-line text-blue">
                    <span>ℹ Updated 1 file:</span>
                    <br/>
                    <span style={{ paddingLeft: '1rem' }}>- src/App.jsx</span>
                  </div>
                </motion.div>
              )}

              {step >= 4 && (
                <div className="terminal-line mt-4">
                  <TypingAnimation text="Success! Project initialization completed." delay={0} className="text-muted" />
                </div>
              )}

              {step >= 5 && (
                <div className="terminal-line">
                  <TypingAnimation text="Opening portfolio..." delay={0} className="text-muted" />
                </div>
              )}
              
              <motion.span 
                animate={{ opacity: [1, 0] }} 
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="terminal-cursor"
              >
                _
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TerminalBootSequence;
