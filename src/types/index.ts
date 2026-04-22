export type RefLike<T> = { current: T };

export type NavBarState = {
  IntervalEvent: (() => void) | null;
  scrolling: boolean | null;
  scrollSizeY: number | null;
};

export type PortfolioState = {
  NavBar: NavBarState;
  Scrolling: { IntervalEvent: null };
};

export type UserdataRefs = {
  timerCookieRef: RefLike<ReturnType<typeof setInterval> | null>;
  windowSizeTracker: RefLike<(() => void) | null>;
  mousePositionTracker: RefLike<((event: MouseEvent) => void) | null>;
};

export type TypingSharedState = {
  keyboardEvent: ((e: KeyboardEvent) => void) | null;
  eventInputLostFocus: (() => void) | null;
};

export type SharedState = {
  portfolio: PortfolioState;
  userdata: UserdataRefs;
  typing: TypingSharedState;
  finishedLoading: boolean;
};
