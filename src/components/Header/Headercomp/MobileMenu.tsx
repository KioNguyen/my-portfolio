import { motion } from "motion/react";
import { Link } from "react-scroll";

type MobileMenuProps = {
  rotate: boolean;
  setRotate: (v: boolean) => void;
  setShowElement: (v: boolean) => void;
  ShowElement: boolean;
};

const MobileMenu = (props: MobileMenuProps) => {
  const closeMenu = () => {
    props.setRotate(!props.rotate);
    props.setShowElement(!props.ShowElement);
  };
  return (
    <>
      <motion.div
        initial={{ x: "100%" }}
        animate={props.rotate ? { x: "0" } : { x: "100%" }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed z-20 flex h-screen w-full duration-300 md:hidden"
      >
        <div
          onClick={() => closeMenu()}
          className="bg-MobileNavColor/30 h-full w-1/4 backdrop-blur-sm hover:cursor-pointer"
        ></div>
        <div className="bg-MobileNavBarColor flex h-full w-3/4 flex-col items-center justify-center space-y-8 font-sans">
          <Link
            to="aboutSection"
            spy={true}
            smooth={true}
            offset={-50}
            duration={200}
            onClick={() => closeMenu()}
            className="flex flex-col space-y-2 text-center"
          >
            <span className="text-AAsecondary font-mono text-xs">01.</span>
            <span className="font-Text2 hover:text-AAsecondary text-sm text-white duration-300 hover:cursor-pointer sm:text-base">
              About
            </span>
          </Link>
          <Link
            to="AISection"
            spy={true}
            smooth={true}
            offset={-50}
            duration={200}
            onClick={() => closeMenu()}
            className="flex flex-col space-y-2 text-center"
          >
            <span className="text-AAsecondary font-mono text-xs">02.</span>
            <span className="font-Text2 ai-gradient-text text-sm font-semibold hover:cursor-pointer sm:text-base">
              AI Engineering
            </span>
          </Link>
          <Link
            to="WhereIhaveWorkedSection"
            spy={true}
            smooth={true}
            offset={-250}
            duration={200}
            onClick={() => closeMenu()}
            className="flex flex-col space-y-2 text-center"
          >
            <span className="text-AAsecondary font-mono text-xs hover:cursor-pointer">
              03.
            </span>
            <span className="font-Text2 hover:text-AAsecondary text-sm text-white duration-300 hover:cursor-pointer sm:text-base">
              Experience
            </span>
          </Link>
          <Link
            to="SomethingIveBuiltSection"
            spy={true}
            smooth={true}
            offset={100}
            duration={200}
            onClick={() => closeMenu()}
            className="flex flex-col space-y-2 text-center"
          >
            <span className="text-AAsecondary font-mono text-xs">04.</span>
            <span className="font-Text2 hover:text-AAsecondary text-sm text-white duration-300 hover:cursor-pointer sm:text-base">
              Work
            </span>
          </Link>
          <Link
            to="GetInTouchSection"
            spy={true}
            smooth={true}
            offset={100}
            duration={200}
            onClick={() => closeMenu()}
            className="flex flex-col space-y-2 text-center"
          >
            <span className="text-AAsecondary font-mono text-xs">05.</span>
            <span className="font-Text2 hover:text-AAsecondary text-sm text-white duration-300 hover:cursor-pointer sm:text-base">
              Contact
            </span>
          </Link>
          <a href={"/resume.pdf"} target={"_blank"} rel="noreferrer">
            <button className="font-Text2 border-AAsecondary hover:bg-ResumeButtonHover text-AAsecondary rounded border px-5 py-2 text-xs sm:px-10 sm:py-4">
              Resume
            </button>
          </a>
        </div>
      </motion.div>
    </>
  );
};
export default MobileMenu;
