"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import CursorCarrotComp from "@/components/TypingProject/CursorCarotComp/CursorCarotComp";
import Footer from "@/components/TypingProject/Footer/Footer";
import {
  calculateAccuracy,
  calculateWpm,
  getData,
  handleOnChangeInput,
} from "@/components/TypingProject/Functions/functions";
import TypingStatistics from "@/components/TypingProject/Statistics/TypingStatistics";
import TimerSpan from "@/components/TypingProject/timer/TimerSpan";
import type {
  ActiveWordWithIndex,
  Data,
  Statistics,
} from "@/components/TypingProject/Types/types";
import { useAppStore } from "@/store/app-store";

const TypingPage = () => {
  const [myText, setMyText] = React.useState<Data>([
    [],
    [],
    { CursorPosition: 0 },
  ]);
  const [activeWordWithIndex, setActiveWordWithIndex] =
    useState<ActiveWordWithIndex | null>(null);
  const [roundCounter, setRoundCounter] = useState<number>(0);
  const [isFinished, setIsFinished] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLDivElement>(null);
  const absoluteTextINputRef = useRef<HTMLDivElement>(null);
  const [inputLostFocus, setInputLostFocus] = useState(false);
  const timeToType = 180;
  const seconds = useRef<number>(timeToType);
  const timerCountingInterval = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );
  const [statistics, setStatistics] = useState<Statistics>([]);
  const [isStartedTyping, setIsStartedTyping] = useState<boolean>(false);

  const restart = useCallback(() => {
    const { sharedState } = useAppStore.getState();
    if (sharedState.typing.keyboardEvent) {
      document.removeEventListener("keydown", sharedState.typing.keyboardEvent);
    }
    seconds.current = timeToType;
    void getData(
      setMyText,
      setActiveWordWithIndex,
      setRoundCounter,
      roundCounter,
    );
    setActiveWordWithIndex(null);
    setIsStartedTyping(false);
    if (inputRef.current?.value) {
      inputRef.current.value = "";
    }
  }, [roundCounter]);

  const updateStatistics = useCallback(() => {
    statistics.push({
      round: roundCounter,
      wpm: calculateWpm(myText[1], timeToType - seconds.current),
      accuracy: calculateAccuracy(myText[1]),
    });
    setStatistics([...statistics]);
  }, [myText, roundCounter, statistics]);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    if (inputLostFocus) {
      sharedState.typing.eventInputLostFocus = () => {
        if (
          absoluteTextINputRef.current?.style &&
          inputLostFocus &&
          textInputRef.current
        ) {
          absoluteTextINputRef.current.style.height =
            textInputRef.current.clientHeight + "px";
        }
      };
      if (sharedState.typing.eventInputLostFocus) {
        window.addEventListener(
          "resize",
          sharedState.typing.eventInputLostFocus,
        );
      }
    } else if (sharedState.typing.eventInputLostFocus) {
      window.removeEventListener(
        "resize",
        sharedState.typing.eventInputLostFocus,
      );
    }
  }, [inputLostFocus]);

  useEffect(() => {
    if (myText[0].length == 0) {
      void getData(
        setMyText,
        setActiveWordWithIndex,
        setRoundCounter,
        roundCounter,
      );
    }
    inputRef.current?.focus();
  }, [myText, activeWordWithIndex, isFinished, roundCounter]);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    inputRef.current?.focus();
    sharedState.typing.keyboardEvent = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.code === "Slash") {
        restart();
      }
    };
  }, [restart]);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    const handler = sharedState.typing.keyboardEvent;
    if (!isFinished || !handler) {
      return;
    }
    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
    };
  }, [isFinished]);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    if (sharedState.typing.keyboardEvent) {
      document.removeEventListener("keydown", sharedState.typing.keyboardEvent);
    }
    if (inputRef.current?.value) {
      inputRef.current.value = "";
    }
    setIsFinished(false);
  }, [roundCounter]);

  useEffect(() => {
    if (inputLostFocus) {
      if (
        absoluteTextINputRef.current?.style &&
        textInputRef.current &&
        inputLostFocus
      ) {
        absoluteTextINputRef.current.style.height =
          textInputRef.current.clientHeight + "px";
      }
    } else {
      inputRef.current?.focus();
    }
  }, [inputLostFocus]);

  useEffect(() => {
    const { sharedState } = useAppStore.getState();
    if (typeof window === "undefined") {
      return;
    }
    clearInterval(sharedState.userdata.timerCookieRef.current ?? undefined);
    window.removeEventListener(
      "resize",
      sharedState.userdata.windowSizeTracker.current ?? (() => {}),
    );
    window.removeEventListener(
      "mousemove",
      sharedState.userdata.mousePositionTracker.current ?? (() => {}),
      false,
    );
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
    <div
      className={`bg-AAprimary flex min-h-screen w-full flex-col items-center justify-center ${
        isFinished ? "pt-48" : ""
      }`}
    >
      {!isFinished && !(myText[1].length == 0) && (
        <>
          <main className="flex w-full flex-col items-center justify-center space-y-12 px-12 md:px-28 lg:px-64 xl:px-80 2xl:px-96">
            <div
              ref={textInputRef}
              className="relative flex h-full w-full flex-col space-y-8"
            >
              {inputLostFocus && (
                <div
                  onClick={() => {
                    setInputLostFocus(false);
                  }}
                  ref={absoluteTextINputRef}
                  className="bg-AAprimary absolute z-10 flex w-full items-center justify-center rounded border-[0.5px] border-gray-700 opacity-90 hover:cursor-pointer"
                >
                  <span className="font-mono text-gray-400">
                    Click to continue..
                  </span>
                </div>
              )}
              {isStartedTyping && (
                <div className="flex w-full justify-between pb-8">
                  <span className="text-sm text-gray-400 md:text-xl">
                    {seconds.current == timeToType
                      ? "0"
                      : calculateWpm(
                          myText[1],
                          timeToType - seconds.current,
                        )}{" "}
                    wpm
                  </span>
                  <TimerSpan
                    setIsFinished={setIsFinished}
                    inputLostFocus={inputLostFocus}
                    seconds={seconds}
                    timerCountingInterval={timerCountingInterval}
                    updateStatistics={updateStatistics}
                  />
                </div>
              )}

              <div
                className="flex flex-wrap px-2 hover:cursor-pointer sm:text-xl md:text-xl lg:text-3xl"
                onClick={() => inputRef.current?.focus()}
              >
                {myText[0].map((item, index) => {
                  if (!item) {
                    return null;
                  }
                  return (
                    <div key={index} className="flex">
                      {item.word.split("").map((char, i) => {
                        const cell = myText[1][item.indexFrom + i];
                        if (!cell) {
                          return null;
                        }
                        if (
                          char.localeCompare(" ") == 0 &&
                          cell.charColor.localeCompare("text-AAError") == 0
                        ) {
                          return (
                            <div key={i} className={`text-AAError relative`}>
                              {i + item.indexFrom ==
                              myText[2].CursorPosition ? (
                                <CursorCarrotComp />
                              ) : (
                                <></>
                              )}
                              <div className="relative">
                                &nbsp;{" "}
                                <div className="bg-AAError absolute bottom-0 h-[3px] w-full"></div>
                              </div>
                            </div>
                          );
                        }
                        if (char.localeCompare(" ") == 0) {
                          return (
                            <div key={i} className="relative">
                              {i + item.indexFrom ==
                              myText[2].CursorPosition ? (
                                <CursorCarrotComp />
                              ) : (
                                <></>
                              )}
                              &nbsp;
                            </div>
                          );
                        }
                        return (
                          <div key={i} className={`relative ${cell.charColor}`}>
                            {char}
                            {i + item.indexFrom == myText[2].CursorPosition ? (
                              <CursorCarrotComp />
                            ) : (
                              <></>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
              <div className="flex w-full justify-center">
                <input
                  onBlur={() => {
                    setInputLostFocus(true);
                  }}
                  ref={inputRef}
                  type="text"
                  className="bg-AAprimary h-0 w-0 border-b-gray-600 px-4 py-2 text-center text-xl text-gray-600 focus:outline-none"
                  onChange={(e) => {
                    if (!activeWordWithIndex) {
                      return;
                    }
                    if (isStartedTyping == false) {
                      setIsStartedTyping(true);
                    }
                    handleOnChangeInput(
                      e.target.value,
                      e,
                      activeWordWithIndex,
                      setActiveWordWithIndex,
                      myText,
                      setMyText,
                      setIsFinished,
                      timerCountingInterval,
                      updateStatistics,
                    );
                  }}
                  onKeyDownCapture={(e) => {
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                      inputRef.current?.setSelectionRange(
                        inputRef.current.value.length,
                        inputRef.current.value.length + 1,
                      );
                    }
                  }}
                />
              </div>
            </div>
          </main>
          <Footer
            className="absolute bottom-0"
            link="https://github.com/KioNguyen/my-portfolio"
          />
        </>
      )}

      {isFinished && (
        <>
          <TypingStatistics
            restart={restart}
            roundCounter={roundCounter}
            seconds={seconds}
            statistics={statistics}
            timeToType={timeToType}
          />
          <Footer className="pt-16" link="https://github.com/KioNguyen/my-portfolio" />
        </>
      )}
    </div>
  );
};

export default TypingPage;
