import React from "react";
import { motion } from "motion/react";

type IconMenuProps = {
  rotate: boolean;
  setRotate: (v: boolean) => void;
  setShowElement: (v: boolean) => void;
  ShowElement: boolean;
  finishedLoading: boolean;
};

const IconMenu = (props: IconMenuProps) => {
  return (
    <div
      className="left-0 mt-2 space-y-2 text-white hover:cursor-pointer md:hidden"
      onClick={() => {
        props.setRotate(!props.rotate);
        props.setShowElement(!props.ShowElement);
      }}
    >
      <div className="flex justify-end">
        <motion.div
          animate={props.rotate ? { y: 10, rotate: 45 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="bg-AAsecondary h-0.5 w-8 rounded"
        ></motion.div>
      </div>
      <motion.div
        animate={props.rotate ? { opacity: 0 } : { opacity: 1 }}
        transition={{ opacity: { duration: 0 } }}
        className="flex justify-end"
      >
        <div className="bg-AAsecondary h-0.5 w-6 rounded"></div>
      </motion.div>
      <div className="flex justify-end">
        <motion.div
          animate={
            props.rotate
              ? { y: -10, width: "150%", rotate: -45 }
              : { y: 0, rotate: 0, width: "50%" }
          }
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="bg-AAsecondary h-0.5 w-4 rounded"
        ></motion.div>
      </div>
    </div>
  );
};
export default IconMenu;
