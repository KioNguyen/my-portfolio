import Img from "..//Image/Img";
export default function About() {
  return (
    <div
      className="flex w-full flex-col items-center space-y-4 px-12 pt-24 opacity-70 duration-500 hover:opacity-100 md:flex-row md:space-x-12 md:px-28 lg:px-64 xl:px-80 2xl:px-96"
      // opacity-10   hover:opacity-100 duration-500
    >
      <div className="flex w-32 flex-none items-center justify-center lg:w-44">
        <Img
          src="/img/kio-portfolio-circle.png"
          alt="About picture"
          className="opacity-80"
        />
      </div>
      <div className="flex flex-col items-center space-y-8">
        <span className="text-center text-2xl font-extrabold text-gray-300 sm:text-3xl md:text-4xl lg:text-5xl">
          What&apos;s this project for?
        </span>
        <span className="text-center font-sans text-sm text-gray-400 italic sm:text-base">
          Most jobs do not explicitly require certain typing speeds, but
          that&apos;s because basic typing skills are taken as a given. Thus,
          you should{" "}
          <span className="font-bold text-gray-300">
            aim for a typing speed of at least 40 WPM
          </span>{" "}
          to keep up a standard level of efficiency at work..However this
          project aim to help you to improve your typing speed by tracking your
          progress in each round and give you a score based on your typing speed
          and accuracy.
        </span>
      </div>
    </div>
  );
}
