import React from "react";
import { motion } from "motion/react";
import ArrowIcon from "../../Icons/ArrowIcon";
import { getTasksTextWithHighlightedKeyword } from "./Descriptions/taskAndType";
import { jobs, type Job } from "./jobs";

// Button sizes: 44px tall in the desktop column, 128px wide in the mobile row.
const ROW_HEIGHT = 44;
const COL_WIDTH = 128;

export default function WhereIHaveWorked() {
  const [selected, setSelected] = React.useState(0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65 }}
      className="bg-AAprimary flex flex-col items-center justify-center space-y-12 py-24"
    >
      {/* // ? Title "Where I've Worked" */}
      <section className="flex flex-row items-center">
        <div className="flex flex-row items-center">
          <ArrowIcon
            className={"text-AAsecondary h-4 w-4 flex-none md:h-6 md:w-5"}
          />
          <span className="text-AAsecondary font-sans text-sm sm:text-xl">
            {" "}
            03.
          </span>
        </div>

        <span className="px-3 text-lg font-bold tracking-wider text-gray-200 opacity-85 md:text-2xl">
          Where I&apos;ve Worked
        </span>
        <div className="h-[0.2px] w-16 bg-gray-400 sm:w-44 md:w-80"></div>
      </section>
      <section className="flex flex-col items-center justify-center space-y-4 md:flex-row md:items-start md:justify-center md:space-y-0 md:space-x-4">
        <CompaniesBar selected={selected} setSelected={setSelected} />
        <JobDescription job={jobs[selected]} />
      </section>
    </motion.div>
  );
}

const CompaniesBar = (props: {
  selected: number;
  setSelected: (index: number) => void;
}) => {
  return (
    <div
      id="WhereIhaveWorkedSection"
      className="scrollbar-hide flex w-screen flex-col items-start justify-start overflow-auto pb-4 sm:items-center sm:justify-center md:w-auto md:flex-row md:overflow-hidden md:pb-0"
    >
      {/* // ? left bar Holder */}
      <div
        style={{ height: jobs.length * ROW_HEIGHT }}
        className="relative order-2 hidden w-0.5 translate-y-1 rounded bg-gray-500 md:order-1 md:block"
      >
        <motion.div
          animate={{ y: props.selected * ROW_HEIGHT }}
          className="bg-AAsecondary absolute h-12 w-0.5 rounded"
        ></motion.div>
      </div>
      {/* // ? Companies name as buttons */}
      <div className="order-1 flex flex-col space-y-1 pl-8 md:order-2 md:pl-0">
        <div className="flex flex-row md:flex-col">
          {jobs.map((job, index) => (
            <button
              key={job.company}
              onClick={() => props.setSelected(index)}
              className={`hover:text-AAsecondary hover:bg-ResumeButtonHover h-11 w-32 flex-none rounded text-center font-mono text-xs duration-500 sm:text-sm md:w-48 md:px-4 md:pl-6 md:text-left ${
                props.selected === index
                  ? "bg-ResumeButtonHover text-AAsecondary"
                  : "text-gray-500"
              }`}
            >
              {job.company}
            </button>
          ))}
        </div>
        <div
          style={{ width: jobs.length * COL_WIDTH }}
          className="block h-0.5 rounded bg-gray-500 md:hidden"
        >
          <motion.div
            animate={{ x: props.selected * COL_WIDTH }}
            className="bg-AAsecondary h-0.5 w-32 rounded"
          ></motion.div>
        </div>
      </div>
    </div>
  );
};

const JobDescription = ({ job }: { job: Job }) => {
  return (
    <div className="flex max-w-xl flex-col space-y-5 px-4 md:px-0">
      <div className="flex flex-col space-y-2">
        <span className="font-Arimo text-sm tracking-wide text-gray-100 sm:text-lg">
          {job.title}{" "}
          <span className="text-AAsecondary">
            @{" "}
            {job.url ? (
              <a
                href={job.url}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {job.company}
              </a>
            ) : (
              job.company
            )}
          </span>
        </span>
        <span className="font-mono text-xs text-gray-500">
          {job.date} · {job.stack}
        </span>
      </div>
      <div className="flex flex-col space-y-4 text-xs sm:text-sm">
        {job.tasks.map((item, index) => (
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
        ))}
      </div>
    </div>
  );
};
