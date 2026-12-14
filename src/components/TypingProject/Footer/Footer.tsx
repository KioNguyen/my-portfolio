import React from "react";
import GithubIcon from "../../Icons/GithubIcon";
import FacebookIcon from "../../Icons/FacebookIcon";
import LinkedinIcon from "../../Icons/LinkedinIcon";
type Props = { href: string; Icon: React.FC<{ className: string }> };
const ClickableIcon = (props: Props) => {
  return (
    <a href={props.href} className="" target={"_blank"} rel="noreferrer">
      <props.Icon
        className={
          "hover:text-AAsecondary h-5 w-5 fill-current text-gray-400 transition duration-800 hover:cursor-pointer"
        }
      />
    </a>
  );
};

export default function Fotter(props: { link: string; className: string }) {
  return (
    <div
      className={` ${props.className} bg-AAprimary flex flex-col items-center justify-center space-y-4 py-8`}
    >
      {/* // ? Reach me at */}
      <div className="flex flex-row space-x-8">
        <ClickableIcon href={"https://github.com/KioNguyen"} Icon={GithubIcon} />
        <ClickableIcon
          href={"https://www.linkedin.com/in/kionguyen98/"}
          Icon={LinkedinIcon}
        />
        <ClickableIcon href={"https://www.facebook.com/kionguyen98/"} Icon={FacebookIcon} />
      </div>
      <a href={props.link} className="" target={"_blank"} rel="noreferrer">
        <div className="group flex flex-col items-center justify-center space-y-2 font-mono text-sm text-gray-400">
          <span className="group-hover:text-AAsecondary text-xs sm:text-sm">
            Designed & Built by Kio Nguyen
          </span>

          <span className="group-hover:text-AAsecondary flex flex-row items-center space-x-2 text-xs">
            <GithubIcon
              className={
                "group-hover:text-AAsecondary h-4 w-4 fill-current text-gray-400 duration-800"
              }
            />
            <span className="">Source code - Github</span>
          </span>
        </div>
      </a>
    </div>
  );
}
