import React from "react";

type Props = {
  size: string;
  title: string;
  value: string;
};

// repeted code for setting Additional Data user location

export default function BlockElem(props: Props) {
  return (
    <div className="flex-none flex-row space-x-2">
      <span
        className={`flex-none font-semibold text-gray-200 ${props.size} text-sm md:text-base`}
      >
        {props.title}
      </span>
      <span className="text-AAsecondary text-sm font-semibold md:text-base">
        {props.value}
      </span>
    </div>
  );
}
