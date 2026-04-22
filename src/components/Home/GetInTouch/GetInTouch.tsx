import { motion } from "motion/react";
import ArrowIcon from "../../Icons/ArrowIcon";

const GetInTouch = () => {
  return (
    <motion.div
      id="GetInTouchSection"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65 }}
      className="bg-AAprimary flex h-96 w-full flex-col items-center space-y-4"
    >
      {/* // ? Title === > What's Next?  */}
      <div className="flex flex-row items-center">
        <ArrowIcon className="text-AAsecondary h-5 w-5 flex-none md:h-6 md:w-5" />
        <div className="flex flex-row items-center space-x-2">
          <span className="text-AAsecondary font-sans text-sm sm:text-base">
            {" "}
            04.
          </span>
          <span className="text-AAsecondary font-sans text-base">
            What&apos;s Next?
          </span>
        </div>
      </div>
      {/* // ? Get In Touch */}
      <span className="text-3xl font-bold tracking-wider text-gray-200 opacity-85 sm:text-4xl">
        Get In Touch
      </span>
      <p className="font-Header flex px-6 text-center tracking-wider text-gray-400 sm:px-16 md:w-[600px] md:px-0">
        Although I&apos;m currently looking for any new opportunities, my inbox
        is always open. Whether you have a question or just want to say hi,
        I&apos;ll try my best to get back to you!
      </p>
      <div className="pt-4">
        <a
          href="mailto:vanhungtbt1998@gmail.com"
          target={"_blank"}
          rel="noreferrer"
        >
          <button className="text-AAsecondary border-AAsecondary rounded border-[1.5px] px-8 py-4 font-mono text-sm">
            Say Hello
          </button>
        </a>
      </div>
    </motion.div>
  );
};

export default GetInTouch;
