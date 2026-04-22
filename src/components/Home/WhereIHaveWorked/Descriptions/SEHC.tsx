import ArrowIcon from "../../../Icons/ArrowIcon";
import { getTasksTextWithHighlightedKeyword } from "./taskAndType";

export default function SEHC() {
  const tasks = [
    {
      text: "Designed and Built UI Components with MaterioUI and Angular for IoT feature, apply and develop machine workflow using Socket and Samsung core SDK.",
      keywords: ["MaterioUI", "Socket", "IoT", "Angular"],
    },
    {
      text: "Maintain backend side by using Clean Architect.",
      keywords: ["Clean Architect"],
    },
    {
      text: "Daily communications and interactions with a non-developers to solve their problems by providing technological solutions and expertise.",
      keywords: ["non-developers"],
    },
  ];

  return (
    <>
      <div className="flex max-w-xl flex-col space-y-5 px-4 md:px-0">
        <div className="spacey-y-2 flex flex-col">
          {/* Title */}
          <span className="font-Arimo text-sm tracking-wide text-gray-100 sm:text-lg">
            Software Engineer <span className="text-AAsecondary">@ NodeJS</span>
          </span>
          {/* Date */}
          <span className="font-mono text-xs text-gray-500">
            August 2020 – December 2021
          </span>
        </div>
        <div className="flex flex-col space-y-4 text-xs sm:text-sm">
          {/* Tasks Description 1 */}
          {tasks.map((item, index) => {
            return (
              <div key={index} className="flex flex-row space-x-1">
                <ArrowIcon className={"text-AAsecondary h-5 w-4 flex-none"} />
                <span
                  className="text-xs text-gray-500 sm:text-sm"
                  dangerouslySetInnerHTML={{
                    __html: getTasksTextWithHighlightedKeyword(
                      item.text,
                      item.keywords,
                    ),
                  }}
                ></span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
