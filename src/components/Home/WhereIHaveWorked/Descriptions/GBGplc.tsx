import ArrowIcon from "../../../Icons/ArrowIcon";
import { getTasksTextWithHighlightedKeyword } from "./taskAndType";

export default function GBGplc() {
  const tasks = [
    {
      text: "Developed dashboard APIs using NodeJS and ExpressJS frameworks.",
      keywords: ["ExpressJS"],
    },
    {
      text: "Using MongoDB to create and handle the database for the CRUD feature. Apply Indexing and Aggregation for better performance.",
      keywords: ["MongoDB"],
    },
    {
      text: "Using SocketIO to push notify, messages to frontend.",
      keywords: ["SocketIO"],
    },
  ];

  return (
    <>
      <div className="flex max-w-xl flex-col space-y-5 px-4 md:px-0">
        <div className="spacey-y-2 flex flex-col">
          {/* Title */}
          <span className="font-Arimo text-sm tracking-wide text-gray-100 sm:text-lg">
            Backend Developer <span className="text-AAsecondary">@ NodeJS</span>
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
