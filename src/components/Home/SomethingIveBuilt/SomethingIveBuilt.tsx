import Link from "next/link";
import { motion } from "motion/react";
import ArrowIcon from "../../Icons/ArrowIcon";
import ExternalLink from "../../Icons/ExternalLink";
import GithubIcon from "../../Icons/GithubIconForSomethingIveBuild";
import Img from "../../smallComp/image/Img";

export default function SomethingIveBuilt() {
  return (
    <motion.div
      id="SomethingIveBuiltSection"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="bg-AAprimary flex w-full flex-col space-y-12 px-4 py-32 sm:px-16 md:px-16 lg:px-24 2xl:px-72"
    >
      {/* // ? Title  */}
      <div className="flex flex-row items-center md:px-0">
        <ArrowIcon
          className={
            "text-AAsecondary h-5 w-5 flex-none translate-y-[2px] md:h-6 md:w-5"
          }
        />
        <div className="flex-none flex-row items-center space-x-2 pr-2">
          <span className="text-AAsecondary font-sans text-sm sm:text-xl">
            {" "}
            03.
          </span>
          <span className="w-44 text-lg font-bold tracking-wider text-gray-200 opacity-85 md:w-56 md:text-2xl">
            {" "}
            Some Things I&apos;ve Built
          </span>
        </div>
        <div className="h-[0.2px] w-full bg-gray-400 md:w-1/2 xl:w-1/3"></div>
      </div>
      <div className="flex flex-col space-y-8 md:space-y-28">
        {/* // ?  Project 1 */}
        <div className="relative w-full md:grid md:h-96 md:grid-cols-12">
          {/* Left image */}
          <div className="bg-AAprimary absolute z-10 hidden h-full w-full grid-cols-12 content-center py-4 md:grid">
            <div className="relative col-span-7 col-start-6 h-full w-full rounded">
              <a
                href={"https://ubiquitous-bublanina-da84ec.netlify.app/"}
                target="_blank"
                rel="noreferrer"
              >
                <div className="bg-AAprimary absolute h-full w-full rounded opacity-50 transition-opacity duration-300 hover:cursor-pointer hover:opacity-0"></div>
              </a>
              <Img
                src={"/img/projects/spm.png"}
                alt={"Project Screen shot"}
                className={`h-full w-full rounded`}
              />
            </div>
          </div>

          {/* right Content */}
          <div className="h-full w-full content-center py-4 md:absolute md:grid md:grid-cols-12">
            {/* background for text in mobile responsive */}
            <div className="bg-opacity-70 absolute z-0 h-full w-full md:order-2">
              <div className="relative h-full w-full">
                <div className="bg-AAsecondary absolute z-10 h-full w-full opacity-10"></div>
                <div className="bg-AAprimary absolute z-10 h-full w-full opacity-80"></div>
                <Img
                  src={"/hackme.jpg"}
                  alt={"Project Screen shot"}
                  className={`h-full w-full`}
                />
              </div>
            </div>

            <div className="col-span-8 flex flex-col items-start space-y-3 px-8 pt-8 sm:pt-12 md:order-1 md:py-0 xl:col-span-6">
              <div className="z-10 flex flex-col space-y-1">
                <span className="text-AAsecondary text-base">
                  Recent Project
                </span>
                <span className="text-AAsecondary text-xl font-bold hover:cursor-pointer md:text-gray-200">
                  Space Management{" "}
                  <span className="text-AAsecondary text-sm">Inprogress</span>
                </span>
              </div>
              <div className="md:bg-AAtertiary z-10 w-full rounded-md py-6 md:p-6">
                <p className="text-left text-gray-300 md:text-gray-400">
                  I had the opportunity to setup the development of Logistic
                  project, which aimed to create a optimized ecosystem for ocean
                  shipping management. Overseeing the planning and development
                  of the project, including the{" "}
                  <span className="text-AAsecondary"> design</span> and
                  implementation of the{" "}
                  <span className="text-AAsecondary"> Feature logic</span> and{" "}
                  <span className="text-AAsecondary"> User interface</span>.
                  Here I share with you{" "}
                  <span className="text-AAsecondary"> Space Management </span>{" "}
                  for overview.
                </p>
              </div>
              <ul className="font-Text2 flex w-full flex-wrap text-sm text-gray-300 md:justify-start md:text-gray-400">
                <span className="z-10 pr-4">NextJS</span>
                <span className="z-10 pr-4">NestJS</span>
                <span className="z-10 pr-4">GraphQL</span>
                <span className="z-10 pr-4">PostgresQL</span>
                <span className="z-10 pr-4">Logistic</span>
              </ul>
              <div className="fle-row z-10 flex space-x-5">
                <GithubIcon link="https://github.com/hktitof/Ypredict" />
                <a
                  href="https://ubiquitous-bublanina-da84ec.netlify.app/"
                  target={"_blank"}
                  rel="noreferrer"
                >
                  <ExternalLink url={""} />
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* // ?  Project  2*/}
        <div className="relative w-full md:grid md:h-96 md:grid-cols-12">
          {/* Left image */}
          <div className="bg-AAprimary absolute z-10 hidden h-full w-full grid-cols-12 content-center py-4 md:grid">
            <div className="relative col-span-7 h-full w-full rounded">
              <Link href={"/typing"}>
                <div
                  // onClick={}
                  className="bg-AAsecondary absolute h-full w-full rounded opacity-20 transition-opacity duration-300 hover:cursor-pointer hover:opacity-0"
                ></div>
              </Link>

              <Img
                src={"/img/projects/typing.png"}
                alt={"Project Screen shot"}
                className={`h-full w-full rounded`}
              />
            </div>
          </div>

          {/* right Content */}
          <div className="h-full w-full content-center py-4 md:absolute md:grid md:grid-cols-12">
            {/* background for text in mobile responsive */}
            <div className="bg-opacity-70 absolute z-0 h-full w-full">
              <div className="relative h-full w-full">
                <div className="bg-AAsecondary absolute z-10 h-full w-full opacity-10"></div>
                <div className="bg-AAprimary absolute z-10 h-full w-full opacity-80"></div>
                <Img
                  src={"/img/projects/typing.png"}
                  alt={"Project Screen shot"}
                  className={`h-full w-full`}
                />
              </div>
            </div>

            <div className="col-span-8 col-start-5 flex flex-col items-start space-y-3 px-8 pt-8 sm:pt-12 md:items-end md:py-0 xl:col-span-6 xl:col-start-7">
              <div className="z-10 flex flex-col space-y-1 md:items-end">
                <span className="text-AAsecondary text-base">
                  Recent Project
                </span>
                <Link href={"/typing"}>
                  <span className="text-AAsecondary text-xl font-bold hover:cursor-pointer md:text-gray-200">
                    Speed Typing
                  </span>
                </Link>
              </div>
              <div className="md:bg-AAtertiary z-10 w-full rounded-md py-6 md:p-6">
                <p className="text-left text-gray-300 md:text-right md:text-gray-400">
                  This project aim to help you to improve your{" "}
                  <span className="text-AAsecondary"> typing </span> by tracking
                  your progress in{" "}
                  <span className="text-AAsecondary"> each round</span> and give
                  you a <span className="text-AAsecondary"> score</span> based
                  on your typing speed and accuracy through a table of{" "}
                  <span className="text-AAsecondary"> statistics</span>.
                </p>
              </div>
              <ul className="font-Text2 flex w-full flex-wrap text-sm text-gray-300 md:justify-end md:text-gray-400">
                <span className="z-10 pr-4">Algorithms</span>
                <span className="z-10 pr-4">Framer Motion</span>
                <span className="z-10 pr-4">Tailwind CSS</span>
                <span className="z-10 pr-4">TypeScript</span>
              </ul>
              <div className="fle-row z-10 flex space-x-5">
                <GithubIcon link="https://github.com/hktitof/Typing" />
                <ExternalLink url={"typing"} />
              </div>
            </div>
          </div>
        </div>

        {/* // ?  Project 3 */}
        <div className="relative w-full md:grid md:h-96 md:grid-cols-12">
          {/* Left image */}
          <div className="bg-AAprimary absolute z-10 hidden h-full w-full grid-cols-12 content-center py-4 md:grid">
            <div className="relative col-span-7 col-start-6 h-full w-full rounded">
              <Link href={"/userdatapuller"}>
                <div className="bg-AAsecondary absolute h-full w-full rounded opacity-20 transition-opacity duration-300 hover:cursor-pointer hover:opacity-0"></div>
              </Link>
              <Img
                src={"/hackme.jpg"}
                alt={"Project Screen shot"}
                className={`h-full w-full rounded`}
              />
            </div>
          </div>

          {/* right Content */}
          <div className="h-full w-full content-center py-4 md:absolute md:grid md:grid-cols-12">
            {/* background for text in mobile responsive */}
            <div className="bg-opacity-70 absolute z-0 h-full w-full md:order-2">
              <div className="relative h-full w-full">
                <div className="bg-AAsecondary absolute z-10 h-full w-full opacity-10"></div>
                <div className="bg-AAprimary absolute z-10 h-full w-full opacity-80"></div>
                <Img
                  src={"/hackme.jpg"}
                  alt={"Project Screen shot"}
                  className={`h-full w-full`}
                />
              </div>
            </div>

            <div className="col-span-8 flex flex-col items-start space-y-3 px-8 pt-8 sm:pt-12 md:order-1 md:py-0 xl:col-span-6">
              <div className="z-10 flex flex-col space-y-1">
                <span className="text-AAsecondary text-base">
                  Recent Project
                </span>
                <Link href={"/userdatapuller"}>
                  <span className="text-AAsecondary text-xl font-bold hover:cursor-pointer md:text-gray-200">
                    User Data puller
                  </span>
                </Link>
              </div>
              <div className="md:bg-AAtertiary z-10 w-full rounded-md py-6 md:p-6">
                <p className="text-left text-gray-300 md:text-gray-400">
                  This project allows you to understand how easy it is to
                  identify and track your browser based on how it appears to
                  websites. Such as your
                  <span className="text-AAsecondary"> location</span>,{" "}
                  <span className="text-AAsecondary">IP Address</span>,{" "}
                  <span className="text-AAsecondary">
                    {","} software, Hardware
                  </span>{" "}
                  and some additional information with the help of cookies.
                </p>
              </div>
              <ul className="font-Text2 flex w-full flex-wrap text-sm text-gray-300 md:justify-start md:text-gray-400">
                <span className="z-10 pr-4">Cookies</span>
                <span className="z-10 pr-4">Google APi</span>
                <span className="z-10 pr-4">Data collecting</span>
                <span className="z-10 pr-4">IP Address</span>
                <span className="z-10 pr-4">Location</span>
              </ul>
              <div className="fle-row z-10 flex space-x-5">
                <GithubIcon link="https://github.com/hktitof/DataPuller" />
                <ExternalLink url={"/userdatapuller"} />
              </div>
            </div>
          </div>
        </div>

        {/* // ? Project 4 */}
        <div className="relative w-full md:grid md:h-96 md:grid-cols-12">
          {/* Left image */}
          <div className="bg-AAprimary absolute z-10 hidden h-full w-full grid-cols-12 content-center py-4 md:grid">
            <div className="relative col-span-7 h-full w-full rounded">
              <a
                href="https://www.haircut.ma"
                target={"_blank"}
                rel="noreferrer"
              >
                <div
                  // onClick={}
                  className="bg-AAprimary absolute h-full w-full rounded opacity-50 transition-opacity duration-300 hover:cursor-pointer hover:opacity-0"
                ></div>
              </a>

              {/* <div className="absolute px-2 bg-AAprimary rounded  ml-4 mt-2 ">
                <span className="text-AAsecondary text-xl">
                  In initiation...
                </span>
              </div> */}

              <Img
                src={"/img/projects/house-management.png"}
                alt={"Project Screen shot"}
                className={`h-full w-full rounded`}
              />
            </div>
          </div>

          {/* right Content */}
          <div className="h-full w-full content-center py-4 md:absolute md:grid md:grid-cols-12">
            {/* background for text in mobile responsive */}
            <div className="bg-opacity-70 absolute z-0 h-full w-full">
              <div className="relative h-full w-full">
                <div className="bg-AAsecondary absolute z-10 h-full w-full opacity-10"></div>
                <div className="bg-AAprimary absolute z-10 h-full w-full opacity-80"></div>
                <Img
                  src={"/img/projects/house-management.png"}
                  alt={"Project Screen shot"}
                  className={`h-full w-full`}
                />
              </div>
            </div>
            <div className="absolute mt-2 ml-4 w-full rounded pr-8 text-end">
              <div className="w-full"></div>
              {/* <span className="text-AAsecondary sm:text-lg bg-AAprimary px-2 py-1 rounded">
                In initiation...
              </span> */}
            </div>
            <div className="col-span-8 col-start-5 flex flex-col items-start space-y-1 px-8 pt-8 sm:space-y-3 sm:pt-12 md:items-end md:py-0 xl:col-span-6 xl:col-start-7">
              <div className="z-10 flex flex-col space-y-1 md:items-end">
                <span className="text-AAsecondary text-base">
                  Recent Project
                </span>
                <a
                  href="https://house-managerment.vercel.app/home"
                  target={"_blank"}
                  rel="noreferrer"
                >
                  <span className="text-AAsecondary text-xl font-bold hover:cursor-pointer md:text-gray-200">
                    House Management
                  </span>
                </a>
              </div>
              <div className="md:bg-AAtertiary z-10 w-full rounded-md py-6 md:p-6">
                <p className="text-left text-gray-300 md:text-right md:text-gray-400">
                  It&apos; a barber shop{" "}
                  <span className="text-AAsecondary">
                    appointment scheduling
                  </span>{" "}
                  & management software it provides{" "}
                  <span className="text-AAsecondary">online scheduling</span>,
                  appointment reminders,{" "}
                  <span className="text-AAsecondary">payments</span>, marketing,
                  and much more! Currently in the{" "}
                  <span className="text-AAsecondary">Initiation phase</span>.
                </p>
              </div>
              <ul className="font-Text2 flex w-full flex-wrap text-sm text-gray-300 md:justify-end md:text-gray-400">
                <span className="z-10 pr-4">House</span>
                <span className="z-10 pr-4">Management</span>
                <span className="z-10 pr-4">Table</span>
                <span className="z-10 pr-4">Form</span>
                <span className="z-10 pr-4">Material UI</span>
              </ul>
              <div className="fle-row z-10 flex space-x-5 pt-2 sm:pt-0">
                <GithubIcon link="https://github.com/KioNguyen/house-management" />
                <a
                  href="https://house-managerment.vercel.app/home"
                  target={"_blank"}
                  rel="noreferrer"
                >
                  <ExternalLink url={""} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* // ?  Project 5 */}
        <div className="relative w-full md:grid md:h-96 md:grid-cols-12">
          {/* Left image */}
          <div className="bg-AAprimary absolute z-10 hidden h-full w-full grid-cols-12 content-center py-4 md:grid">
            <div className="relative col-span-7 col-start-6 h-full w-full rounded">
              <a
                href="https://github.com/hktitof/CallCenter"
                target={"_blank"}
                rel="noreferrer"
              >
                <div className="bg-AAprimary absolute h-full w-full rounded opacity-60 transition-opacity duration-300 hover:cursor-pointer hover:opacity-0"></div>
              </a>

              <Img
                src={"/CallCenter.png"}
                alt={"Project Screen shot"}
                className={`h-full w-full rounded`}
              />
            </div>
          </div>

          {/* right Content */}
          <div className="h-full w-full content-center py-4 md:absolute md:grid md:grid-cols-12">
            {/* background for text in mobile responsive */}
            <div className="bg-opacity-70 absolute z-0 h-full w-full md:order-2">
              <div className="relative h-full w-full">
                <div className="bg-AAprimary absolute z-10 h-full w-full opacity-50"></div>
                <div className="bg-AAprimary absolute z-10 h-full w-full opacity-80"></div>
                <Img
                  src={"/CallCenter.png"}
                  alt={"Project Screen shot"}
                  className={`h-full w-full`}
                />
              </div>
            </div>

            <div className="col-span-8 flex flex-col items-start px-8 pt-8 sm:space-y-3 sm:pt-12 md:order-1 md:py-0 xl:col-span-6">
              <div className="z-10 flex flex-col space-y-1">
                <span className="text-AAsecondary text-base">
                  Recent Project
                </span>
                <a
                  href="https://github.com/hktitof/CallCenter"
                  target={"_blank"}
                  rel="noreferrer"
                >
                  <span className="text-AAsecondary text-xl font-bold hover:cursor-pointer md:text-gray-200">
                    Call Center Management System
                  </span>
                </a>
              </div>
              <div className="md:bg-AAtertiary z-10 w-full rounded-md py-6 md:p-6">
                <p className="text-left text-gray-300 md:text-gray-400">
                  A{" "}
                  <span className="text-AAsecondary">
                    JavaFX call center management system
                  </span>{" "}
                  project it is used for receiving or transmitting a large
                  volume of enquiries between the agent and the customer,it
                  handles the communication between agents & clients it can be
                  used for the both side client & agent side to handle the
                  messages and issues.
                </p>
              </div>
              <ul className="font-Text2 flex w-full flex-wrap text-sm text-gray-300 md:justify-start md:text-gray-400">
                <span className="z-10 pr-4">JavaFX</span>
                <span className="z-10 pr-4">Java Concurrency</span>
                <span className="z-10 pr-4">MultiThreading</span>
                <span className="z-10 pr-4">MySQL</span>
              </ul>
              <div className="fle-row z-10 flex space-x-5 pt-2 sm:pt-0">
                <GithubIcon link="https://github.com/hktitof/CallCenter" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
