"use client";

import { useEffect, useRef, useState } from "react";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import Startup from "@/components/Header/StartupLogo/Startup";
import AboutMe from "@/components/Home/AboutMe/AboutMe";
import AIExperience from "@/components/Home/AIExperience/AIExperience";
import GetInTouch from "@/components/Home/GetInTouch/GetInTouch";
import MyName from "@/components/Home/MyName/MyName";
import SocialMediaArround from "@/components/Home/SocialMediaArround/SocialMediaArround";
import SomethingIveBuilt from "@/components/Home/SomethingIveBuilt/SomethingIveBuilt";
import ThisCantBeReached from "@/components/Home/ThisSiteCantBeReached/ThisCantBeReached";
import WhereIHaveWorked from "@/components/Home/WhereIHaveWorked/WhereIHaveWorked";
import { useAppStore } from "@/store/app-store";

const HomePage = () => {
  const [showElement, setShowElement] = useState(false);
  const [showThisCantBeReached, setShowThisCantBeReached] = useState(true);
  const homeRef = useRef<HTMLDivElement>(null);
  const finishedLoading = useAppStore((s) => s.sharedState.finishedLoading);
  const setFinishedLoading = useAppStore((s) => s.setFinishedLoading);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    clearInterval(sharedState.userdata.timerCookieRef.current ?? undefined);
    if (typeof window !== "undefined") {
      window.removeEventListener(
        "resize",
        sharedState.userdata.windowSizeTracker.current ?? (() => {}),
      );
      window.removeEventListener(
        "mousemove",
        sharedState.userdata.mousePositionTracker.current ?? (() => {}),
        false,
      );
      window.removeEventListener(
        "resize",
        sharedState.typing.eventInputLostFocus ?? (() => {}),
      );
      if (sharedState.typing.keyboardEvent) {
        document.removeEventListener(
          "keydown",
          sharedState.typing.keyboardEvent,
        );
      }
    }
    const t1 = setTimeout(() => {
      setShowElement(true);
    }, 4500);

    const t2 = setTimeout(() => {
      setShowThisCantBeReached(false);
    }, 5400);

    const t3 = setTimeout(() => {
      setShowElement(false);
      setFinishedLoading(true);
    }, 10400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [setFinishedLoading]);

  return (
    <div className="bg-AAprimary relative min-h-screen w-full snap-mandatory">
      {!finishedLoading && showThisCantBeReached ? <ThisCantBeReached /> : null}
      {!finishedLoading && showElement ? <Startup /> : null}
      <Header finishedLoading={finishedLoading} sectionsRef={homeRef} />
      <MyName finishedLoading={finishedLoading} />
      <SocialMediaArround finishedLoading={finishedLoading} />
      {finishedLoading ? <AboutMe /> : null}
      {finishedLoading ? <AIExperience /> : null}
      {finishedLoading ? <WhereIHaveWorked /> : null}
      {finishedLoading ? <SomethingIveBuilt /> : null}
      {finishedLoading ? <GetInTouch /> : null}
      {finishedLoading ? (
        <Footer
          githubUrl={"https://github.com/KioNguyen/my-portfolio"}
          hideSocialsInDesktop={true}
        />
      ) : null}
    </div>
  );
};

export default HomePage;
