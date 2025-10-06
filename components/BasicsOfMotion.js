import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const BasicsOfMotion = () => {
  // Spring animations are controlled by properties like stiffness and damping, not by duration-based ease curves.
  // AnimatePresence is a Framer Motion component that makes it easy to animate components when they are added to or removed from the React tree.
// layout prop in Framer Motion enables automatic, smooth animations for an element's size and position whenever its layout changes
  const [isVisible, setIsVisible] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        placeContent: "center",
        height: "100vh",
        gap: "1rem",
      }}
    >
      <motion.button
        className="example-button"
        onClick={() => setIsVisible(!isVisible)}
        layout
      >
        Show/Hide
      </motion.button>
      <AnimatePresence mode="popLayout">
        {isVisible && (
          <motion.div
            initial={{
              rotate: "0deg",
              scale: 0,
              y: 0
            }}
            animate={{
              rotate: "180deg",
              scale: 1,
              y: [0, 150, -150, 0]
            }}
            transition={{
              duration: 1,
              times: [0, 0.25, 0.5, 1],
              ease: "easeIn",
            }}
            exit={{
              rotate: "0deg",
              scale: 0,
            }}
            style={{
              width: 150,
              height: 150,
              background: "black",
            }}
          ></motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BasicsOfMotion;
