import React from "react";
import { motion } from "motion/react";

const Text3DFlip = ({
  children,
  className = "",
  textClassName = "",
  flipTextClassName = "",
  rotateDirection = "top",
  staggerDuration = 0.02,
  staggerFrom = "first",
  transition = { type: "spring", damping: 25, stiffness: 160 }
}) => {
  const characters = String(children).split("");
  
  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      className={className}
      style={{ 
        position: 'relative', 
        display: 'inline-flex', 
        overflow: 'hidden', 
        whiteSpace: 'nowrap',
        perspective: "1000px" 
      }}
    >
      <span style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', borderWidth: 0 }}>
        {children}
      </span>
      
      <span className={textClassName} style={{ display: 'flex' }} aria-hidden="true">
        {characters.map((char, i) => {
          const delay = staggerFrom === "first" ? i * staggerDuration : (characters.length - i - 1) * staggerDuration;
          return (
            <motion.span
              key={`front-${i}`}
              style={{ display: 'inline-block', transformOrigin: "center" }}
              variants={{
                initial: { rotateX: 0, y: 0 },
                hover: { 
                  rotateX: rotateDirection === "top" ? 90 : -90,
                  y: rotateDirection === "top" ? "-50%" : "50%"
                }
              }}
              transition={{ ...transition, delay }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          );
        })}
      </span>

      <span className={flipTextClassName} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex' }} aria-hidden="true">
        {characters.map((char, i) => {
          const delay = staggerFrom === "first" ? i * staggerDuration : (characters.length - i - 1) * staggerDuration;
          return (
            <motion.span
              key={`back-${i}`}
              style={{ display: 'inline-block', transformOrigin: "center" }}
              variants={{
                initial: { 
                  rotateX: rotateDirection === "top" ? -90 : 90,
                  y: rotateDirection === "top" ? "50%" : "-50%"
                },
                hover: { rotateX: 0, y: 0 }
              }}
              transition={{ ...transition, delay }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          );
        })}
      </span>
    </motion.div>
  );
};

export default Text3DFlip;
