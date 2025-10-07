import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const ViewBaseAnimaions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true});

  useEffect(() => {
    console.log("Is in view => ", ref);
  }), [isInView];

  return (
    <>  
      <div style={{ height: "150vh" }} />
      <motion.div
        style={{
          height: "100vh",
          background: "black",
        }}
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
        }}
      />

      <motion.div
        style={{
          height: "100vh",
          background: isInView ? "blue" : "red",
          transition: "1s background",
        }}
        ref={ref}
      />
    </>
  );
};

export default ViewBaseAnimaions;
