import React from "react";
import { motion } from "motion/react";
import ArrowIcon from "../../Icons/ArrowIcon";
import AlphaNetwork from "./Descriptions/AlphaNetwork";
import CMCGlobal from "./Descriptions/CMCGlobal";
import GBGplc from "./Descriptions/GBGplc";
import SEHC from "./Descriptions/SEHC";
import SuperBerry from "./Descriptions/SuperBerry";
import VNPT from "./Descriptions/VNPT";
export default function WhereIHaveWorked() {
  // ? INFORMATIONAL control the green position using px,
  // ? INFORMATIONAL the default value of barRef's class should be at the beginning translate-y-[0px]
  const getDescription = () => {
    switch (DescriptionJob) {
      case "CMCGlobal":
        return <CMCGlobal />;
      case "SEHC":
        return <SEHC />;
      case "GBGplc":
        return <GBGplc />;
      case "SuperBerry":
        return <SuperBerry />;
      case "AlphaNetwork":
        return <AlphaNetwork />;
      case "VNPT":
        return <VNPT />;
      default:
        return null;
    }
  };
  const [DescriptionJob, setDescriptionJob] = React.useState("CMCGlobal");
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
            02.
          </span>
        </div>

        <span className="px-3 text-lg font-bold tracking-wider text-gray-200 opacity-85 md:text-2xl">
          Where I&apos;ve Worked
        </span>
        <div className="h-[0.2px] w-16 bg-gray-400 sm:w-44 md:w-80"></div>
      </section>
      {/* // ? Where I've Worked Content section */}
      <section className="flex flex-col items-center justify-center space-y-4 md:flex-row md:items-start md:justify-center md:space-y-0 md:space-x-4">
        {/* // ? Left side of Where I've Worked, contains the bar and name of companies */}
        <CompaniesBar setDescriptionJob={setDescriptionJob} />
        {/* // ? Description for The job */}
        {getDescription()}
      </section>
    </motion.div>
  );
}

type CompaniesBarProps = {
  setDescriptionJob: (job: string) => void;
};

type CompanyButtonProps = {
  ButtonOrderOfcompanyNameBackgroundColorGreen: number;
  CompanyName: string;
  BarPosition: number;
  BarAvobePosition: number;
  DescriptionJob: string;
  CompanyNameBackgroundColorGreen: boolean[];
  setDescriptionJob: (job: string) => void;
};

const CompaniesBar = (props: CompaniesBarProps) => {
  const [barPosition, setBarPosition] = React.useState<number>(-8);
  const [barAbovePosition, setBarAbovePosition] = React.useState<number>(0);
  const [companyNameBackgroundColorGreen, setCompanyNameBackgroundColorGreen] =
    React.useState<boolean[]>([true, false, false, false, false, false]);
  const CompanyButton = (props: CompanyButtonProps) => {
    return (
      <button
        onClick={() => {
          setBarPosition(props.BarPosition);
          setBarAbovePosition(props.BarAvobePosition);
          props.setDescriptionJob(props.DescriptionJob);
          setCompanyNameBackgroundColorGreen(
            props.CompanyNameBackgroundColorGreen,
          );
        }}
        className={`hover:text-AAsecondary hover:bg-ResumeButtonHover w-32 flex-none rounded py-3 text-center font-mono text-xs duration-500 sm:text-sm md:w-44 md:px-4 md:pl-6 md:text-left ${
          companyNameBackgroundColorGreen[
            props.ButtonOrderOfcompanyNameBackgroundColorGreen
          ]
            ? "bg-ResumeButtonHover text-AAsecondary"
            : "text-gray-500"
        }`}
      >
        {props.CompanyName}
      </button>
    );
  };

  return (
    <div
      id="WhereIhaveWorkedSection"
      className="scrollbar-hide flex w-screen flex-col items-start justify-start overflow-auto pb-4 sm:items-center sm:justify-center md:w-auto md:flex-row md:overflow-hidden md:pb-0"
    >
      {/* // ? left bar Holder */}
      <div className="relative order-2 hidden h-0.5 w-34 translate-y-1 rounded bg-gray-500 md:order-1 md:block md:h-64 md:w-0.5">
        {/* // ? animated left bar */}
        <motion.div
          animate={{ y: barPosition }}
          // ref={barRef}
          className={`bg-AAsecondary absolute h-0.5 w-10 rounded md:h-12 md:w-0.5`}
        ></motion.div>
      </div>
      {/* // ? Companies name as buttons */}
      <div className="order-1 flex flex-col space-y-1 pl-8 md:order-2 md:pl-0">
        <div className="flex flex-row md:flex-col">
          <CompanyButton
            ButtonOrderOfcompanyNameBackgroundColorGreen={0}
            CompanyName="CMC Global"
            BarPosition={-8}
            BarAvobePosition={1}
            DescriptionJob="CMCGlobal"
            CompanyNameBackgroundColorGreen={[
              true,
              false,
              false,
              false,
              false,
              false,
            ]}
            setDescriptionJob={props.setDescriptionJob}
          />
          <CompanyButton
            ButtonOrderOfcompanyNameBackgroundColorGreen={1}
            CompanyName="SEHC"
            BarPosition={36}
            BarAvobePosition={129}
            DescriptionJob="SEHC"
            CompanyNameBackgroundColorGreen={[
              false,
              true,
              false,
              false,
              false,
              false,
            ]}
            setDescriptionJob={props.setDescriptionJob}
          />
          <CompanyButton
            ButtonOrderOfcompanyNameBackgroundColorGreen={2}
            CompanyName="GBG plc"
            BarPosition={80}
            BarAvobePosition={257}
            DescriptionJob="GBGplc"
            CompanyNameBackgroundColorGreen={[
              false,
              false,
              true,
              false,
              false,
              false,
            ]}
            setDescriptionJob={props.setDescriptionJob}
          />
          <CompanyButton
            ButtonOrderOfcompanyNameBackgroundColorGreen={3}
            CompanyName="SuperBerry"
            BarPosition={122}
            BarAvobePosition={385}
            DescriptionJob="SuperBerry"
            CompanyNameBackgroundColorGreen={[
              false,
              false,
              false,
              true,
              false,
              false,
            ]}
            setDescriptionJob={props.setDescriptionJob}
          />
          <CompanyButton
            ButtonOrderOfcompanyNameBackgroundColorGreen={4}
            CompanyName="Alpha Network"
            BarPosition={166}
            BarAvobePosition={513}
            DescriptionJob="AlphaNetwork"
            CompanyNameBackgroundColorGreen={[
              false,
              false,
              false,
              false,
              true,
              false,
            ]}
            setDescriptionJob={props.setDescriptionJob}
          />
          <CompanyButton
            ButtonOrderOfcompanyNameBackgroundColorGreen={5}
            CompanyName="VNPT"
            BarPosition={210}
            BarAvobePosition={641}
            DescriptionJob="VNPT"
            CompanyNameBackgroundColorGreen={[
              false,
              false,
              false,
              false,
              false,
              true,
            ]}
            setDescriptionJob={props.setDescriptionJob}
          />
        </div>
        <div className="block h-0.5 w-[760px] rounded bg-gray-500 md:hidden">
          <motion.div
            animate={{ x: barAbovePosition }}
            className="bg-AAsecondary h-0.5 w-[128px] rounded"
          ></motion.div>
        </div>
      </div>
    </div>
  );
};
