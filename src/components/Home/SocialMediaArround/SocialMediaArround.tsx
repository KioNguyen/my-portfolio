import type { ComponentType, SVGProps } from "react";
import { motion } from "motion/react";
import GithubIcon from "../../Icons/GithubIcon";
import InstagramIcon from "../../Icons/InstagramIcon";
import LinkedinIcon from "../../Icons/LinkedinIcon";
import YoutubeIcon from "../../Icons/YoutubeIcon";

type IconAnimProps = {
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;
};

const IconClickableWithAnimation = (props: IconAnimProps) => {
  const Icon = props.Icon;
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className=""
    >
      <a href={props.href} className="" target={"_blank"} rel="noreferrer">
        <Icon
          className={
            "hover:text-AAsecondary h-6 w-6 fill-current text-gray-400 hover:cursor-pointer"
          }
        />
      </a>
    </motion.div>
  );
};

const SocialMediaArround = (props: { finishedLoading: boolean }) => {
  return (
    <>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{
          delay: props.finishedLoading ? 0 : 11,
          duration: props.finishedLoading ? 0 : 0.5,
          ease: "easeOut",
        }}
        className="fixed bottom-0 left-0 z-10 hidden flex-row items-center justify-between px-12 lg:flex"
      >
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="flex flex-col items-center justify-center space-y-5">
            {/* Github Icon */}
            <IconClickableWithAnimation
              Icon={GithubIcon}
              href={"https://github.com/hktitof"}
            />
            {/* Linkedin icon */}
            <IconClickableWithAnimation
              Icon={LinkedinIcon}
              href={"https://www.linkedin.com/in/abdellatif-anaflous/"}
            />
            {/* Instagram Icon */}
            <IconClickableWithAnimation
              Icon={InstagramIcon}
              href={"https://www.instagram.com/titof_abdo/"}
            />
            {/* Youtube Icon */}
            <IconClickableWithAnimation
              Icon={YoutubeIcon}
              href={"https://www.youtube.com/@abdellatif_anaflous"}
            />
          </div>
          <div className="h-28 w-0.5 bg-gray-400"></div>
        </div>
      </motion.div>

      {/* // ? Email Address bar               */}
      <motion.div
        initial={{ y: "170%" }}
        animate={{ y: "0%" }}
        // ! change delay from 0 to 11
        transition={{
          delay: props.finishedLoading ? 0 : 11,
          duration: props.finishedLoading ? 0 : 0.5,
          ease: "easeOut",
        }}
        className="fixed right-0 bottom-0 z-10 hidden flex-row items-center justify-between lg:flex"
      >
        <div className="flex flex-col items-center justify-center space-y-24">
          {/* Open Email on click */}
          <motion.div
            initial={{ rotate: 90 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className=""
          >
            <a
              href="mailto:vanhungtbt1998@gmail.com"
              target={"_blank"}
              rel="noreferrer"
            >
              <span className="font-Header hover:text-AAsecondary tracking-wide text-gray-400 hover:cursor-pointer">
                vanhungtbt1998@gmail.com
              </span>
            </a>
          </motion.div>

          <div className="h-24 w-0.5 bg-gray-400"></div>
        </div>
      </motion.div>
    </>
  );
};

export default SocialMediaArround;
