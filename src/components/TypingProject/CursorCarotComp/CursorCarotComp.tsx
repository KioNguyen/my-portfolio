import { motion } from "motion/react";
export default function CursorCarotComp() {
  return (
    <motion.span
      initial={{ opacity: 0, x: 0 }}
      animate={{ opacity: [1, 0] }}
      transition={{
        opacity: { duration: 0.8, repeat: Infinity },
      }}
      className="bg-AAsecondary absolute top-1 left-0 h-4 w-[3px] rounded sm:bottom-0 sm:h-5 lg:h-8"
    ></motion.span>
  );
}
