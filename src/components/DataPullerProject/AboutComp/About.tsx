import Img from "../../smallComp/image/Img";
export default function About() {
  return (
    <div className="flex h-full w-full flex-col items-center space-y-4 py-8 md:flex-row md:space-x-12 md:px-8">
      <div className="flex w-32 flex-none items-center justify-center lg:w-44">
        <Img
          src="/img/kio-portfolio-circle.png"
          alt="About picture"
          className="opacity-80"
        />
      </div>
      <div className="flex flex-col items-center space-y-8">
        <span className="text-2xl font-extrabold text-gray-300 sm:text-3xl md:text-4xl lg:text-5xl">
          What&apos;s this project for?
        </span>
        <span className="text-center font-sans text-sm text-gray-400 italic sm:text-base">
          It&apos;s no secret that sites want to know as much as possible about
          their visitors, whether it&apos;s to show them targeted ads or improve
          their user experience. The goal of this project is to give you an idea
          about types of information that websites can collect and access from
          you. No matter what the privacy settings of your browser are, certain
          information about you is inevitably revealed to the sites you visit.
          For example, you start sharing your IP address as soon as you go
          online, which can be used to pinpoint your approximate location.
        </span>
      </div>
    </div>
  );
}
