import type { RefObject } from "react";
import React from "react";

type Props = {
  minTens: RefObject<HTMLSpanElement | null>;
  minUnits: RefObject<HTMLSpanElement | null>;
  secTens: RefObject<HTMLSpanElement | null>;
  secUnits: RefObject<HTMLSpanElement | null>;
};
export default function Timer(props: Props) {
  return (
    <div className="w-full">
      <div className="flex flex-col space-y-1">
        <span className="sm:text-xl">Time you spent</span>
        <div className="flex flex-row justify-center space-x-4">
          <div className="spacey-y-1 flex flex-col items-center">
            <div className="flex flex-row space-x-1">
              <div className="flex flex-col items-center space-y-1">
                <div className="border-AAsecondary flex h-8 w-6 items-center justify-center rounded border-[1.5px] sm:h-10 sm:w-8">
                  <span
                    ref={props.minTens}
                    className="font-mono text-sm text-white sm:text-2xl"
                  >
                    0
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <div className="border-AAsecondary flex h-8 w-6 items-center justify-center rounded border-[1.5px] sm:h-10 sm:w-8">
                  <span
                    ref={props.minUnits}
                    className="font-mono text-sm text-white sm:text-2xl"
                  >
                    0
                  </span>
                </div>
              </div>
            </div>
            <span className="m:text-base text-sm">Minutes</span>
          </div>
          <div className="spacey-y-1 flex flex-col items-center">
            <div className="flex flex-row space-x-1">
              <div className="flex flex-col items-center space-y-1">
                <div className="border-AAsecondary flex h-8 w-6 items-center justify-center rounded border-[1.5px] sm:h-10 sm:w-8">
                  <span
                    ref={props.secTens}
                    className="font-mono text-sm text-white sm:text-2xl"
                  >
                    0
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <div className="border-AAsecondary flex h-8 w-6 items-center justify-center rounded border-[1.5px] sm:h-10 sm:w-8">
                  <span
                    ref={props.secUnits}
                    className="font-mono text-sm text-white sm:text-2xl"
                  >
                    0
                  </span>
                </div>
              </div>
            </div>
            <span className="text-sm sm:text-base">Seconds</span>
          </div>
        </div>
      </div>
    </div>
  );
}
