import ArrowIcon from "../../../Icons/ArrowIcon";
import { getTasksTextWithHighlightedKeyword } from "./taskAndType";

export default function CMCGlobal() {
  const tasks = [
    {
      text: "Apply NestJS (Typescript) on backend side, creating GraphQL APIs, and SSO Authentication.",
      keywords: ["NestJS", "GraphQL", "SSO Authentication"],
    },
    {
      text: "Work with a variety of different languages, platforms, frameworks, and content management systems such as JavaScript, TypeScript, Next.js/React, AWS.",
      keywords: ["Next.js/React", "AWS"],
    },
    {
      text: "Interfaced with developers on a daily basis, providing technological expertise.",
      keywords: [],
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
            December 2021 - Now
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
