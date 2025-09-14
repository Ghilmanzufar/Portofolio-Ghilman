import { motion, useAnimation, useAnimationControls } from 'framer-motion';
import { useEffect } from 'react';

const LoadingProgressBar = ({ isLoading }) => {
  const controls = useAnimation();

  useEffect(() => {
    if (isLoading) {
      controls.start({
        width: "0%",
        transition: { duration: 0.1 }
      }).then(() => {
        controls.start({
          width: "100%",
          transition: { duration: 2, ease: "easeInOut" }
        });
      });
    } else {
      controls.start({
        width: "100%",
        transition: { duration: 0.3 }
      }).then(() => {
        controls.start({
          opacity: 0,
          transition: { duration: 0.5 }
        });
      });
    }
  }, [isLoading, controls]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 z-50"
      initial={{ width: 0 }}
      animate={controls}
    />
  );
};

export default LoadingProgressBar;