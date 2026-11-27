

"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

export default function WelcomeScreen() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      () => setVisible(false),
      reduceMotion ? 600 : 3000
    );

    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="welcome-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="welcome-stars" aria-hidden="true">
            <span className="star star-one">✦</span>
            <span className="star star-two">✧</span>
            <span className="star star-three">✦</span>
            <span className="star star-four">✧</span>
            <span className="star star-five">✦</span>
          </div>

          <motion.div
            className="welcome-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <p className="welcome-subtitle">
              UN UNIVERSO POR DESCUBRIR
            </p>

            <h1>
              Bienvenido<span>.</span>
            </h1>

            <motion.div
              className="welcome-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            />

            <p className="welcome-description">
              BYRON · PORTAFOLIO DIGITAL · 2026
            </p>
          </motion.div>

          <div className="welcome-footer">
            APRENDER <span>✦</span> CREAR <span>✦</span> INNOVAR
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
