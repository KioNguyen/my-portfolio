import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAppStore } from "@/store/app-store";
import DesktopMenu from "./Headercomp/DesktopMenu";
import IconMenu from "./Headercomp/IconMenu";
import Logo from "./Headercomp/Logo";
import MobileMenu from "./Headercomp/MobileMenu";

const Header = (props: {
  finishedLoading: boolean;
  sectionsRef: React.RefObject<HTMLDivElement | null>;
}) => {
  const RefNavBar = useRef<HTMLDivElement>(null);
  const [showElement, setShowElement] = useState(false);
  const [rotate, setRotate] = useState<boolean>(false);
  const scrollSizeY = useRef<number>(0);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    if (sharedState.portfolio.NavBar.IntervalEvent == null) {
      sharedState.portfolio.NavBar.IntervalEvent = () => {
        if (scrollSizeY.current == 0) {
          scrollSizeY.current = window.scrollY;
        } else {
          if (window.scrollY > 50) {
            if (window.scrollY > scrollSizeY.current) {
              if (RefNavBar) {
                RefNavBar.current?.classList.remove("translate-y-0");
                RefNavBar.current?.classList.add("-translate-y-full");
              }
            } else {
              RefNavBar.current?.classList.add("translate-y-0");
              RefNavBar.current?.classList.remove("-translate-y-full");
            }
            scrollSizeY.current = window.scrollY;
          }
        }
      };
    }
  }, []);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    if (sharedState.portfolio.NavBar.scrolling == null) {
      sharedState.portfolio.NavBar.scrolling = true;
      scrollSizeY.current = 0;
      if (
        typeof window !== "undefined" &&
        sharedState.portfolio.NavBar.IntervalEvent
      ) {
        window.addEventListener(
          "scroll",
          sharedState.portfolio.NavBar.IntervalEvent,
        );
      }
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setShowElement(true);
    }, 10400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    document.body.style.overflow = rotate ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [rotate]);

  return (
    <>
      <MobileMenu
        rotate={rotate}
        setRotate={setRotate}
        setShowElement={setShowElement}
        ShowElement={showElement}
      />
      <motion.div
        ref={RefNavBar}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          opacity: { delay: props.finishedLoading ? 0 : 9.4, duration: 0 },
        }}
        className={`fixed w-full ${
          showElement ? `bg-opacity-70 shadow-xl` : `bg-opacity-0`
        } bg-AAprimary z-20 flex translate-y-0 justify-between px-6 py-2 transition duration-4000 sm:px-12 sm:py-4`}
      >
        <Logo finishedLoading={props.finishedLoading} />

        <IconMenu
          rotate={rotate}
          setRotate={setRotate}
          setShowElement={setShowElement}
          ShowElement={showElement}
          finishedLoading={props.finishedLoading}
        />

        <DesktopMenu finishedLoading={props.finishedLoading} />
      </motion.div>
    </>
  );
};
export default Header;
