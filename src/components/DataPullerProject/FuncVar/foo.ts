import type {
  Dispatch,
  MutableRefObject,
  RefObject,
  SetStateAction,
} from "react";
import type { SharedState } from "@/types";

export type CookieCutterApi = {
  get: (name: string) => string | undefined;
  set: (name: string, value: string) => void;
};
import { detect } from "detect-browser";
import { getGPUTier } from "detect-gpu";

const display = (value: unknown, fallback = "Checking...") => {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }
  return String(value);
};

// ? this will update secUnits each second, secTens, minUnits, minTens cookies then update the span from cookies values
export const CookieTimeCounter = ({
  sharedState,
  secUnits,
  secTens,
  minUnits,
  minTens,
  cookieCutter,
}: {
  sharedState: SharedState;
  secUnits: RefObject<HTMLSpanElement | null>;
  secTens: RefObject<HTMLSpanElement | null>;
  minUnits: RefObject<HTMLSpanElement | null>;
  minTens: RefObject<HTMLSpanElement | null>;
  cookieCutter: CookieCutterApi;
}) => {
  if (typeof window !== "undefined") {
    // Cookie existence verification
    if (cookieCutter.get("timer-sec-units")) {
      console.log(
        "current cookie timer-sec-units value in useEffect: ",
        cookieCutter.get("timer-sec-units"),
      );
    } else {
      console.log("timer cookie not exist");
      cookieCutter.set("timer-sec-units", String("0"));
      cookieCutter.set("timer-sec-tens", String("0"));
      cookieCutter.set("timer-min-units", String("0"));
      cookieCutter.set("timer-min-tens", String("0"));
    }
    sharedState.userdata.timerCookieRef.current = setInterval(function () {
      const countSec = Number(cookieCutter.get("timer-sec-units")) + 1;
      cookieCutter.set("timer-sec-units", String(countSec));

      if (countSec > 9) {
        cookieCutter.set("timer-sec-units", String("0"));
        cookieCutter.set(
          "timer-sec-tens",
          String(Number(cookieCutter.get("timer-sec-tens")) + 1),
        );
        const countSecTens = Number(cookieCutter.get("timer-sec-tens"));
        if (countSecTens > 5) {
          cookieCutter.set("timer-sec-tens", String("0"));
          cookieCutter.set(
            "timer-min-units",
            String(Number(cookieCutter.get("timer-min-units")) + 1),
          );
          const countMinUnits = Number(cookieCutter.get("timer-min-units"));
          if (countMinUnits > 9) {
            cookieCutter.set("timer-min-units", String("0"));
            cookieCutter.set(
              "timer-min-tens",
              String(Number(cookieCutter.get("timer-min-tens")) + 1),
            );
          }
        }
      }
      // this checking is to prevent from type checking,
      // "secUnits.current" will be undefined if it is not yet rendered on the other pages
      if (
        secUnits.current &&
        secTens.current &&
        minUnits.current &&
        minTens.current
      ) {
        secUnits.current.innerText = display(
          cookieCutter.get("timer-sec-units"),
          "0",
        );
        secTens.current.innerText = display(
          cookieCutter.get("timer-sec-tens"),
          "0",
        );
        minUnits.current.innerText = display(
          cookieCutter.get("timer-min-units"),
          "0",
        );
        minTens.current.innerText = display(
          cookieCutter.get("timer-min-tens"),
          "0",
        );
      }

      console.log("Cookie Timer Setter...");
    }, 1000);
  }
};

// ? Declare Mouse Event and Window size tracker event
export const MouseWindowEventListners = ({
  sharedState,
  windowWidth,
  windowHeight,
  mouseX,
  mouseY,
}: {
  sharedState: SharedState;
  windowWidth: RefObject<HTMLSpanElement | null>;
  windowHeight: RefObject<HTMLSpanElement | null>;
  mouseX: RefObject<HTMLSpanElement | null>;
  mouseY: RefObject<HTMLSpanElement | null>;
}) => {
  sharedState.userdata.windowSizeTracker.current = () => {
    if (windowWidth.current && windowHeight.current) {
      windowWidth.current.innerText = String(window.innerWidth);
      windowHeight.current.innerText = String(window.innerHeight);
    }
    console.log("Window Size Tracker...");
  };
  // assint mousePositionTracker.current here to use in the as fallback function for the event
  // and to remove the event in the other pages
  sharedState.userdata.mousePositionTracker.current = (event: MouseEvent) => {
    if (mouseX.current && mouseY.current) {
      mouseX.current.innerText = String(event.pageX);
      mouseY.current.innerText = String(event.pageY);
    }
    console.log("Mouse Position Tracker...");
  };
  // Apply this event Listener on Client
  if (typeof window !== "undefined") {
    // window size tracker
    window.addEventListener(
      "resize",
      sharedState.userdata.windowSizeTracker.current,
    );
    window.addEventListener(
      "mousemove",
      sharedState.userdata.mousePositionTracker.current,
      false,
    );
  }
};
// ? async function for getting user information. IP, location, zip code, browser, OS, GPU, etc.
export const userInfo = async ({
  setLocation,
  setZipCode,
  setGpuTier,
  userData,
  cookieCutter,
  lastVisit_Ref,
  firstVisit_Ref,
}: {
  setLocation: Dispatch<SetStateAction<number[]>>;
  setZipCode: Dispatch<SetStateAction<string | undefined>>;
  setGpuTier: Dispatch<SetStateAction<Record<string, unknown> | null>>;
  userData: MutableRefObject<Record<string, unknown> | null>;
  cookieCutter: CookieCutterApi;
  lastVisit_Ref: RefObject<HTMLSpanElement | null>;
  firstVisit_Ref: RefObject<HTMLSpanElement | null>;
}) => {
  // this api will return current ip address of the requester
  const IP_Address = async () => {
    return fetch("https://api.ipify.org/?format=json")
      .then((res) => res.json())
      .then((data) => data.ip);
  };
  // call api by passing the IP address of the requester & store in api_data
  const api_data = async () => {
    return fetch("/api/userInfoByIP/" + (await IP_Address()))
      .then((res) => res.json())
      .then((data) => data);
  };
  //to determine the browser info
  const browser = detect();
  // get user Data from the api
  const result = (await api_data()) as Record<string, unknown> | undefined;
  if (!result || typeof result !== "object") {
    return;
  }
  if (browser) {
    result["browser"] = browser.name;
    result["browserVersion"] = browser.version;
    result["browserOS"] = browser.os;
  }
  if (screen) {
    result["screenWidth"] = screen.width;
    result["screenHeight"] = screen.height;
    result["screenOrientationType"] = screen.orientation.type;
    result["screenColorDepth"] = screen.colorDepth + " bits";
  }
  if (navigator) {
    result["NavigatorLanguages"] = navigator.languages;
    result["NavigatorLogicalCores"] = navigator.hardwareConcurrency + " cores";
  }
  // ? this will add battery level if it's supported on the browser
  const nav = navigator as Navigator & {
    getBattery?: () => Promise<{ level: number }>;
  };
  if (typeof nav !== "undefined" && typeof nav.getBattery === "function") {
    void nav.getBattery().then((battery) => {
      result["batteryLevel"] = String(battery.level * 100) + " %";
    });
  } else {
    result["batteryLevel"] = "Not supported";
  }
  const lat = Number(result.lat);
  const lon = Number(result.lon);
  setLocation([lat, lon]);
  setZipCode(String(result.zip ?? ""));
  userData.current = result;
  if (cookieCutter.get("first-visit")) {
    if (lastVisit_Ref.current) {
      lastVisit_Ref.current.innerText = cookieCutter.get("last-visit") ?? "";
    }
    cookieCutter.set("last-visit", String(result.datetime ?? ""));
  } else {
    if (lastVisit_Ref.current) {
      lastVisit_Ref.current.innerText = "Now";
    }
    cookieCutter.set("first-visit", String(result.datetime ?? ""));
    cookieCutter.set("last-visit", String(result.datetime ?? ""));
  }
  if (firstVisit_Ref.current) {
    firstVisit_Ref.current.innerText = cookieCutter.get("first-visit") ?? "";
  }
  const gpuTier_data = await getGPUTier();
  setGpuTier(gpuTier_data);
};

// ? update Location on click event callback function
export const onClickUpdateLocation = async (
  setUpdatingLocatinResult: Dispatch<SetStateAction<boolean>>,
  setUpdatingLocation: Dispatch<SetStateAction<boolean>>,
  setLocation: Dispatch<SetStateAction<number[]>>,
  setZipCode: Dispatch<SetStateAction<string | undefined>>,
) => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser");
    return;
  }
  // function will be executed after permission is authorized
  function success(position: GeolocationPosition) {
    setLocation([position.coords.latitude, position.coords.longitude]);
    const temp_array_location = [];
    temp_array_location.push(position.coords.latitude);
    temp_array_location.push(position.coords.longitude);
    // set new lat and lon
    setLocation([...temp_array_location]);
    // Show Map
    setUpdatingLocation(false);
    // Hide "Unable to retieve location" message
    setUpdatingLocatinResult(false);

    // call the api by passing new lat and lon
    const api_get_zip = async (lat: number, lon: number) => {
      return fetch("/api/userInfoByLatLon/" + lat + "/" + lon)
        .then((res) => res.json())
        .then((data) => {
          return data;
        });
    };
    // change zipcode useState
    const setNewZip = async () =>
      setZipCode(
        await api_get_zip(position.coords.latitude, position.coords.longitude),
      );
    setNewZip();

    console.log(
      "Updated == > Longitude:",
      position.coords.longitude,
      "Latitude:",
      position.coords.latitude,
    );
  }
  // function will be executed after permission is denied
  function error() {
    // error Show Unable to retieve location message
    setUpdatingLocatinResult(true);
    //Show Map after failed to update location
    setUpdatingLocation(false);
  }
  // ask for permission to access location
  navigator.geolocation.getCurrentPosition(success, error);
};

// data for Additional Information Section 1
export const Additional_data = (
  userData: MutableRefObject<Record<string, unknown> | null>,
  gpuTier: Record<string, unknown> | null,
) => {
  const langs = userData.current?.NavigatorLanguages as string[] | undefined;
  return [
    { title: "Browser :", value: display(userData.current?.browser) },
    {
      title: "Browser Version :",
      value: display(userData.current?.browserVersion),
    },
    {
      title: "Languages :",
      value: langs?.length ? langs.join(", ") : "Checking...",
    },
    { title: "OS :", value: display(userData.current?.browserOS) },
    {
      title: "CPU cores :",
      value: display(userData.current?.NavigatorLogicalCores),
    },
    {
      title: "GPU :",
      value: display(gpuTier?.gpu),
    },
  ];
};

// data for the table
export const tableData = (
  userData: MutableRefObject<Record<string, unknown> | null>,
  zipCode: string | undefined,
) => {
  return [
    {
      title: "IP Address :",
      value: display(userData.current?.query),
    },
    { title: "City :", value: display(userData.current?.city) },
    { title: "Zip Code :", value: display(zipCode) },
    {
      title: "Region :",
      value: display(userData.current?.regionName),
    },
    {
      title: "Region Code :",
      value: display(userData.current?.region),
    },
    { title: "Country :", value: display(userData.current?.country) },
    {
      title: "Current Date/time :",
      value: display(userData.current?.datetime),
    },
    {
      title: "Battery :",
      value: display(userData.current?.batteryLevel),
    },
    { title: "As :", value: display(userData.current?.as) },
  ];
};
