"use client";

import cookieCutter from "cookie-cutter";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import About from "@/components/DataPullerProject/AboutComp/About";
import BlockElem from "@/components/DataPullerProject/BlockElem/BlockElem";
import {
  Additional_data,
  CookieTimeCounter,
  MouseWindowEventListners,
  onClickUpdateLocation,
  tableData,
  userInfo,
} from "@/components/DataPullerProject/FuncVar/foo";
import LatLonTable from "@/components/DataPullerProject/LatLonTable/LatLonTable";
import TableRow from "@/components/DataPullerProject/TableRow/TableRow";
import Timer from "@/components/DataPullerProject/TimerComp/Timer";
import Footer from "@/components/Footer/Footer";
import Loader from "@/components/Icons/Loader";
import { useAppStore } from "@/store/app-store";

const Map = dynamic(() => import("@/components/DataPullerProject/Map"), {
  ssr: false,
});

const UserDataPullerPage = () => {
  const [location, setLocation] = useState<number[]>([0, 0]);
  const [updatingLocation, setUpdatingLocation] = useState<boolean>(false);
  const [updatingLocatinResult, setUpdatingLocatinResult] =
    useState<boolean>(false);
  const [zipCode, setZipCode] = useState<string | undefined>(undefined);
  const userData = useRef<Record<string, unknown> | null>(null);
  const [gpuTier, setGpuTier] = useState<Record<string, unknown> | null>(null);
  const windowWidth = useRef<HTMLSpanElement>(null);
  const windowHeight = useRef<HTMLSpanElement>(null);
  const mouseX = useRef<HTMLSpanElement>(null);
  const mouseY = useRef<HTMLSpanElement>(null);
  const secUnits = useRef<HTMLSpanElement>(null);
  const secTens = useRef<HTMLSpanElement>(null);
  const minUnits = useRef<HTMLSpanElement>(null);
  const minTens = useRef<HTMLSpanElement>(null);
  const firstVisitRef = useRef<HTMLSpanElement>(null);
  const lastVisitRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    CookieTimeCounter({
      sharedState,
      secUnits,
      secTens,
      minUnits,
      minTens,
      cookieCutter,
    });
    MouseWindowEventListners({
      sharedState,
      windowWidth,
      windowHeight,
      mouseX,
      mouseY,
    });

    void userInfo({
      setLocation,
      setZipCode,
      setGpuTier,
      userData,
      cookieCutter,
      lastVisit_Ref: lastVisitRef,
      firstVisit_Ref: firstVisitRef,
    });
  }, []);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    if (typeof window === "undefined") {
      return;
    }
    window.removeEventListener(
      "resize",
      sharedState.typing.eventInputLostFocus ?? (() => {}),
    );
    if (sharedState.typing.keyboardEvent) {
      document.removeEventListener("keydown", sharedState.typing.keyboardEvent);
    }
    if (sharedState.portfolio.NavBar.IntervalEvent) {
      window.removeEventListener(
        "scroll",
        sharedState.portfolio.NavBar.IntervalEvent,
      );
    }
    sharedState.portfolio.NavBar.IntervalEvent = null;
    sharedState.portfolio.NavBar.scrolling = null;
    sharedState.portfolio.NavBar.scrollSizeY = null;
  }, []);

  return (
    <div className="bg-AAprimary min-h-screen w-full px-4 text-white md:px-16 lg:px-24 xl:px-44 2xl:px-64">
      <div className="h-full w-full py-16 sm:px-12">
        <div className="flex w-full flex-col items-center justify-around space-y-4 pb-6 md:flex-row">
          <span className="text-AAsecondary text-lg font-bold md:text-4xl">
            <span className="text-white hover:cursor-pointer">IP :</span>{" "}
            {(userData.current?.query as string | undefined) || "Checking..."}
          </span>

          <LatLonTable type="Mobile" location={location} />
        </div>
        <div className="flex h-full w-full flex-col md:flex-row">
          <div className="order-2 flex h-full flex-col space-y-3 md:order-1 md:w-2/3 md:pr-10">
            <div className="pt-4 pb-2 sm:pt-0">
              <span className="pb-8 text-xl font-bold underline sm:text-2xl">
                General Information :
              </span>
            </div>
            <table className="w-full border-2 border-gray-300 font-mono">
              <tbody>
                {tableData(userData, zipCode).map((item, index) => {
                  return <TableRow item={item} key={index} />;
                })}
              </tbody>
            </table>

            <div className="pt-4 pb-2 sm:pt-8">
              <span className="text-xl font-bold underline sm:text-2xl">
                Additional Information &#58;
              </span>
            </div>
            <section className="flex flex-col space-y-3 font-mono lg:flex-row lg:space-y-0 lg:space-x-4">
              <div className="flex-none flex-col space-y-3">
                {Additional_data(userData, gpuTier).map((item, index) => {
                  return (
                    <BlockElem
                      key={index}
                      size="32"
                      title={item.title}
                      value={item.value}
                    />
                  );
                })}
              </div>

              <div className="flex-none flex-col space-y-3">
                <BlockElem
                  size="md:w-52 w-44"
                  title=" Screen orientation :"
                  value={
                    (userData.current?.screenOrientationType as string) || ""
                  }
                />
                <BlockElem
                  size="w-32"
                  title="Screen size :"
                  value={
                    (userData.current?.screenWidth || "") +
                    " x " +
                    (userData.current?.screenHeight || "")
                  }
                />

                <div className="flex flex-row space-x-2">
                  <span className="w-32 flex-none text-sm font-semibold text-gray-200 md:text-base">
                    Window size :
                  </span>
                  <span className="text-AAsecondary text-sm font-semibold md:text-base">
                    <span ref={windowWidth} className="text-AAsecondary">
                      {(userData.current?.screenWidth as string) || ""}
                    </span>
                    <span className="text-gray-300"> x </span>
                    <span ref={windowHeight} className="text-AAsecondary">
                      {(userData.current?.screenHeight as string) || ""}
                    </span>
                  </span>
                </div>

                <div className="flex-none flex-row space-x-2">
                  <span className="w-36 flex-none text-sm font-semibold text-gray-200 md:text-base">
                    Mouse position :
                  </span>
                  <span className="text-AAsecondary text-sm font-semibold md:text-base">
                    <span className="text-gray-300">X - </span>
                    <span ref={mouseX} className="text-AAsecondary">
                      {0}
                    </span>
                    <span className="text-gray-300">, Y - </span>
                    <span ref={mouseY} className="text-AAsecondary">
                      {0}
                    </span>
                  </span>
                </div>
                <BlockElem
                  size="w-44"
                  title="Screen Color Depth :"
                  value={
                    (userData.current?.screenColorDepth as string) ||
                    "Checking..."
                  }
                />
                <BlockElem
                  size="w-44"
                  title="fps :"
                  value={
                    gpuTier?.fps != null ? String(gpuTier.fps) : "Checking..."
                  }
                />
              </div>
            </section>
          </div>
          <div className="order-1 flex h-full w-full flex-col items-center md:order-2 md:w-1/3 md:pt-12">
            <div className="w-full pb-5">
              <div className="flex w-full flex-col items-center space-y-2">
                <div className="flex flex-row space-x-1 text-sm">
                  <span className="">First visit :</span>
                  <span ref={firstVisitRef} className="text-AAsecondary"></span>
                </div>
                <div className="flex flex-row space-x-1 text-sm">
                  <span className="">Last visit :</span>
                  <span ref={lastVisitRef} className="text-AAsecondary"></span>
                </div>
              </div>
            </div>
            <div className="relative h-64 w-full pb-8 md:h-80">
              <div
                className={`${
                  updatingLocation ? "" : "hidden"
                } absolute z-10 flex h-full w-full items-center justify-center border-[1px] border-white`}
              >
                <div className="flex flex-col items-center space-y-2">
                  <Loader className="fill-AAsecondary mr-2 h-8 w-8 animate-spin text-gray-200 dark:text-gray-600" />
                  <span className="">Updating location...</span>
                </div>
              </div>
              <div
                className={`${
                  updatingLocation ? "hidden" : ""
                } z-10 h-full w-full`}
              >
                <Map lat={location[0]} lon={location[1]} />
              </div>
            </div>
            <div className="flex flex-col items-center space-y-2 text-center">
              <span className="">Location not accurate?</span>
              <span
                onClick={() => {
                  setUpdatingLocation(true);
                  void onClickUpdateLocation(
                    setUpdatingLocatinResult,
                    setUpdatingLocation,
                    setLocation,
                    setZipCode,
                  );
                }}
                className="text-AAsecondary text-sm underline hover:cursor-pointer"
              >
                Update My IP Location
              </span>
              {updatingLocatinResult ? (
                <span className="text-sm">
                  Unable to retrieve your location!!
                  <br /> Please Allow location permission
                </span>
              ) : null}
              <LatLonTable type="Desktop" location={location} />

              <Timer
                secTens={secTens}
                secUnits={secUnits}
                minTens={minTens}
                minUnits={minUnits}
              />
            </div>
          </div>
        </div>
      </div>
      <About />
      <Footer
        githubUrl="https://github.com/KioNguyen/my-portfolio"
        hideSocialsInDesktop={false}
      />
    </div>
  );
};

export default UserDataPullerPage;
