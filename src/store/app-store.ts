import { create } from "zustand";
import type { SharedState } from "@/types";

const createInitialSharedState = (): SharedState => ({
  portfolio: {
    NavBar: {
      IntervalEvent: null,
      scrolling: null,
      scrollSizeY: null,
    },
    Scrolling: { IntervalEvent: null },
  },
  userdata: {
    timerCookieRef: { current: null },
    windowSizeTracker: { current: null },
    mousePositionTracker: { current: null },
  },
  typing: {
    keyboardEvent: null,
    eventInputLostFocus: null,
  },
  finishedLoading: false,
});

type AppStore = {
  sharedState: SharedState;
  setFinishedLoading: (value: boolean) => void;
};

export const useAppStore = create<AppStore>((set) => ({
  sharedState: createInitialSharedState(),
  setFinishedLoading: (finishedLoading) =>
    set((state) => ({
      sharedState: { ...state.sharedState, finishedLoading },
    })),
}));
