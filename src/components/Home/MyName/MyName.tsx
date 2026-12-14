import { motion } from "motion/react";

const MyName = (props: { finishedLoading: boolean }) => {
  return (
    <div className="flex h-full flex-col justify-center px-8 py-32 sm:px-8 sm:py-52 md:px-28 lg:px-32 xl:px-56 2xl:px-72">
      <motion.span
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: {
            delay: props.finishedLoading ? 0 : 10.4,
            duration: props.finishedLoading ? 0 : 0.2,
          },
          y: {
            delay: props.finishedLoading ? 0 : 10.4,
            duration: props.finishedLoading ? 0 : 0.2,
          },
        }}
        className="flex flex-col items-start space-y-6"
      >
        <span className="border-AAsecondary/40 bg-AAsecondary/10 text-AAsecondary inline-flex items-center space-x-2 rounded-full border px-3 py-1 font-mono text-xs">
          <span className="relative flex h-2 w-2">
            <span className="bg-AAsecondary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"></span>
            <span className="bg-AAsecondary relative inline-flex h-2 w-2 rounded-full"></span>
          </span>
          <span>AI Engineer · Full-stack · Open to opportunities</span>
        </span>
        <span className="text-AAsecondary font-mono">Hi, my name is</span>
      </motion.span>
      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: {
            delay: props.finishedLoading ? 0 : 10.5,
            duration: props.finishedLoading ? 0 : 0.2,
          },
          y: {
            delay: props.finishedLoading ? 0 : 10.5,
            duration: props.finishedLoading ? 0 : 0.2,
          },
        }}
        className="mt-4 text-3xl font-bold text-gray-300 sm:text-5xl md:text-6xl lg:text-7xl"
      >
        Kio Nguyen.
      </motion.h1>
      <motion.h2
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: {
            delay: props.finishedLoading ? 0 : 10.6,
            duration: props.finishedLoading ? 0 : 0.2,
          },
          y: {
            delay: props.finishedLoading ? 0 : 10.6,
            duration: props.finishedLoading ? 0 : 0.2,
          },
        }}
        className="mt-4 text-3xl font-bold text-gray-400 sm:text-5xl md:text-6xl lg:text-7xl"
      >
        I build <span className="ai-gradient-text">AI-powered</span>{" "}
        products.
      </motion.h2>

      <motion.h3
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: {
            delay: props.finishedLoading ? 0 : 10.7,
            duration: props.finishedLoading ? 0 : 0.2,
          },
          y: {
            delay: props.finishedLoading ? 0 : 10.7,
            duration: props.finishedLoading ? 0 : 0.2,
          },
        }}
        className="font-Header sm:text-md mt-10 text-sm tracking-wider text-gray-400 md:text-lg"
      >
        I&apos;m a <span className="text-AAsecondary">full-stack engineer</span>{" "}
        with 8 years of shipping production systems, now focused on{" "}
        <br className="hidden md:block" />
        <span className="text-AAsecondary">LLM apps</span>,{" "}
        <span className="text-AAsecondary">AI agents</span> and{" "}
        <span className="text-AAsecondary">document AI</span>, built on
        TypeScript, NestJS and Next.js.
      </motion.h3>
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: {
            delay: props.finishedLoading ? 0 : 10.8,
            duration: props.finishedLoading ? 0 : 0.2,
          },
          y: {
            delay: props.finishedLoading ? 0 : 10.8,
            duration: props.finishedLoading ? 0 : 0.2,
          },
        }}
        className="mt-12 flex flex-wrap gap-4"
      >
        <a
          href="#AISection"
          className="from-AAsecondary rounded bg-gradient-to-r to-fuchsia-400 px-4 py-3 font-semibold text-gray-900 shadow-[0_0_24px_rgba(100,255,218,0.35)] transition hover:shadow-[0_0_36px_rgba(232,121,249,0.45)] sm:px-8 sm:py-4"
        >
          <span className="text-gray-900">See my AI work</span>
        </a>
        <a
          href={"/resume.pdf"}
          target={"_blank"}
          rel="noreferrer"
          className="bg-AAprimary border-AAsecondary hover:bg-ResumeButtonHover rounded border px-4 py-3 sm:px-8 sm:py-4"
        >
          <span className="text-AAsecondary">Check out my resume!</span>
        </a>
      </motion.div>
    </div>
  );
};

export default MyName;
