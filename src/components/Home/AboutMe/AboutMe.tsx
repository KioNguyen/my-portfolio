import { motion } from "motion/react";
import ArrowIcon from "@/components/Icons/ArrowIcon";
import Img from "@/components/smallComp/image/Img";

const AboutMe = () => {
  const technologies = [
    [
      "TypeScript / JavaScript",
      "React / Next.js",
      "Angular",
      "React Native",
      "Tailwind CSS / MUI",
      "GraphQL / gRPC",
      "LLMs: OpenAI / Claude",
      "AI agents / MCP",
    ],
    [
      "Node.js / NestJS",
      "PostgreSQL / MongoDB / Prisma",
      "Kafka / Redis / BullMQ",
      "AWS / Terraform",
      "Kubernetes / GitOps",
      "Keycloak / SSO",
    ],
  ];
  return (
    <motion.div
      id="aboutSection"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65 }}
      className="bg-AAprimary flex snap-start flex-col items-center py-20"
    >
      {/* // ? 0.1 About Me */}
      <div className="flex w-full flex-col space-y-8 px-4 sm:w-[500px] sm:px-0 md:w-[700px] lg:w-[900px]">
        <div className="flex flex-row items-center">
          <div className="mr-4 flex flex-row items-center">
            <ArrowIcon
              className={
                "text-AAsecondary h-4 w-4 flex-none translate-y-[0.5px] md:h-6 md:w-5"
              }
            />
            <span className="text-AAsecondary font-Header text-sm sm:text-xl">
              {" "}
              01.
            </span>
            <span className="flex-none pl-4 text-lg font-bold tracking-wider text-gray-200 opacity-85 sm:text-2xl">
              About Me
            </span>
          </div>
          <div className="ml-4 h-[0.2px] w-full bg-gray-400 sm:w-72"></div>
        </div>
        {/* // ? Paragraphs */}

        <div className="flex w-full flex-col space-y-8 sm:space-x-2 md:flex-row md:space-y-0 md:space-x-8">
          <div className="w-full space-y-4 text-sm sm:text-base md:w-7/12">
            <div className="font-Header">
              <span className="tracking-wide text-gray-400">
                Hello! My name is Kio and I enjoy building software that
                real businesses run on. My journey started back in 2018 when I
                picked up <span className="text-AAsecondary">JavaScript</span>{" "}
                with NodeJS, and I graduated in Software Engineering from{" "}
                <span className="text-AAsecondary">HCMUTE</span> in 2020.
              </span>
            </div>
            <div className="font-Header tracking-wide">
              <span className="text-gray-400">
                Fast-forward to today, I&apos;ve shipped products for{" "}
                <span className="text-AAsecondary">Samsung</span>,{" "}
                <span className="text-AAsecondary">Ocean Network Express</span>,{" "}
                <span className="text-AAsecondary">ADB SAFEGATE</span>,{" "}
                <span className="text-AAsecondary">Yara</span> and{" "}
                <span className="text-AAsecondary">Setel</span>, across
                logistics, fintech, healthcare, aviation and
                EV charging. These days my focus is{" "}
                <span className="text-AAsecondary">AI engineering</span>:
                vision-LLM document extraction, tool-using{" "}
                <span className="text-AAsecondary">agents</span> with OpenAI and
                Claude, and{" "}
                <span className="text-AAsecondary">AI-native workflows</span>{" "}
                with Claude Code and MCP.
              </span>
            </div>

            <div className="font-Header tracking-wide">
              <span className="text-gray-400">
                Here are a few technologies I&apos;ve been working with
                recently:
              </span>
            </div>
            <div className="font-Header flex flex-row space-x-16 tracking-wide">
              <div className="flex flex-row items-center space-x-2">
                <div className="flex flex-col space-y-4 text-sm sm:text-base">
                  {technologies[0].map((tech, index) => {
                    return (
                      <div
                        key={index}
                        className="flex flex-row items-center space-x-2"
                      >
                        <ArrowIcon className={"text-AAsecondary h-3 w-3"} />
                        <span className="text-xs text-gray-400 sm:text-sm">
                          {tech}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-row items-center space-x-2">
                <div className="flex flex-col space-y-4 text-sm sm:text-base">
                  {technologies[1].map((tech, index) => {
                    return (
                      <div
                        key={index}
                        className="flex flex-row items-center space-x-2"
                      >
                        <ArrowIcon className={"text-AAsecondary h-3 w-3"} />
                        <span className="text-xs text-gray-400 sm:text-sm">
                          {tech}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          {/* // ? Image in Desktop and Tablet */}
          <div className="group relative hidden md:block md:h-72 md:w-72 lg:h-96 lg:w-96">
            <div className="border-AAsecondary absolute h-5/6 w-5/6 translate-x-5 translate-y-5 rounded border-2 duration-300 group-hover:translate-x-3 group-hover:translate-y-3"></div>

            <div className="absolute h-5/6 w-5/6 overflow-hidden rounded">
              <div className="bg-AAsecondary absolute h-full w-full overflow-hidden rounded opacity-10 duration-300 group-hover:opacity-0"></div>
              <Img
                src={"/img/kio-portfolio.jpg"}
                className={"rounded-lg object-contain"}
                alt="My Image Not Found"
              />
            </div>
          </div>
          {/* // ?Image in Mobile */}
          <div className="relative flex h-48 w-full items-center justify-center md:hidden">
            <div className="border-AAsecondary absolute h-full w-48 translate-x-5 translate-y-5 rounded border-2"></div>
            <div className="absolute h-full w-48 overflow-hidden rounded">
              <Img
                src={"/img/kio-portfolio.jpg"}
                className={"rounded-lg object-contain"}
                alt="My Image Not Found"
              />
            </div>
            <div className="bg-AAsecondary absolute h-full w-48 overflow-hidden rounded opacity-10"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutMe;
