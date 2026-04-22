import type { ComponentType, SVGProps } from "react";
import GithubIcon from "../Icons/GithubIcon";
import InstagramIcon from "../Icons/InstagramIcon";
import LinkedinIcon from "../Icons/LinkedinIcon";

type IconComponent = ComponentType<
  SVGProps<SVGSVGElement> & { className?: string }
>;

type ClickableIconProps = {
  href: string;
  Icon: IconComponent;
};

const ClickableIcon = (props: ClickableIconProps) => {
  const Icon = props.Icon;
  return (
    <a href={props.href} className="" target={"_blank"} rel="noreferrer">
      <Icon
        className={
          "hover:text-AAsecondary h-5 w-5 fill-current text-gray-400 hover:cursor-pointer"
        }
      />
    </a>
  );
};
const IconsData: ClickableIconProps[] = [
  { href: "https://github.com/KioNguyen", Icon: GithubIcon },
  {
    href: "https://www.linkedin.com/in/hungnv98/",
    Icon: LinkedinIcon,
  },
  { href: "https://www.instagram.com/vanhung___/", Icon: InstagramIcon },
];

const Footer = (props: {
  githubUrl: string;
  hideSocialsInDesktop: boolean;
}) => {
  return (
    <div className="bg-AAprimary flex flex-col items-center justify-center space-y-4 py-8">
      {/* // ? Reach me at */}
      <div
        className={`flex flex-row space-x-8 ${
          props.hideSocialsInDesktop ? "lg:hidden" : ""
        }`}
      >
        {IconsData.map((iconData, index) => {
          return (
            <ClickableIcon
              key={index}
              href={iconData.href}
              Icon={iconData.Icon}
            />
          );
        })}
      </div>
      <a href={props.githubUrl} className="" target={"_blank"} rel="noreferrer">
        <div className="group flex flex-col items-center justify-center space-y-2 font-mono text-sm text-gray-400">
          <span className="group-hover:text-AAsecondary text-xs sm:text-sm">
            Designed & Built by Kio Nguyen
          </span>

          <span className="group-hover:text-AAsecondary flex flex-row items-center space-x-2 text-xs">
            <GithubIcon
              className={
                "group-hover:text-AAsecondary h-4 w-4 fill-current text-gray-400"
              }
            />
            <span className="">Source code - Github</span>
          </span>
        </div>
      </a>
    </div>
  );
};

export default Footer;
