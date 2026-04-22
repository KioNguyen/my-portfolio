import { motion } from "motion/react";
import StatisticsTab from "../statisticsTab/StatisticsTab";
import RestartIcon from "../Icons/RestartIcon";
import About from "../AboutComp/About";
import { Statistics } from "../Types/types";
import { MutableRefObject } from "react";
type Props = {
  restart: () => void;
  statistics: Statistics;
  roundCounter: number;
  timeToType: number;
  seconds: MutableRefObject<number>;
};
export default function TypingStatistics(props: Props) {
  return (
    <>
      <section className="flex h-full w-full flex-row items-center justify-center space-x-4 pb-16 sm:space-x-12">
        {/* Shortcuts mention */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hover:text-AAsecondary flex flex-col items-center text-gray-400 duration-300"
        >
          <span className="text-xs sm:text-base">Windows : Ctrl + /</span>
          <span className="text-xs sm:text-base">Or</span>
          <span className="text-xs sm:text-base">Mac : Cmd + /</span>
        </motion.div>
        {/**Separator */}
        <div className="h-8 w-[2px] rounded bg-gray-400"></div>
        {/* Restart part */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onClick={() => {
            console.log("Restarted By a click!!!!");
            props.restart();
          }}
          className="group flex flex-row items-center space-x-3 hover:cursor-pointer"
        >
          <div className="h-5 w-5 sm:h-8 sm:w-8">
            <RestartIcon />
          </div>
          <span className="group-hover:text-AAsecondary font-mono text-sm text-gray-400 duration-200 group-hover:translate-x-2 sm:text-lg">
            Restart
          </span>
        </motion.div>
      </section>
      {/* Round Statistics I caDetails */}
      <section className="flex w-full flex-col space-y-2 sm:px-12 md:px-28 lg:px-64 xl:px-80 2xl:px-96">
        <StatisticsTab
          statistics={props.statistics}
          round={props.roundCounter}
          finishedTime={(props.timeToType - props.seconds.current).toString()}
        />
      </section>
      <About />
    </>
  );
}
