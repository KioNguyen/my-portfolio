import React from "react";
import { motion } from "motion/react";

const getTopScore = (st: Statistics) => {
  if (st.length > 1) {
    const statics = [...st.slice(0).reverse()];
    const first = statics[0];
    if (!first) {
      return null;
    }
    let topScore = first.wpm;
    let topScoreIndex = 0;
    statics.forEach((item, index) => {
      if (!item) {
        return;
      }
      if (item.wpm > topScore) {
        topScore = item.wpm;
        topScoreIndex = index;
      }
    });
    return topScoreIndex;
  }
  return null;
};

const isTopScore = (index: number, statistics: Statistics) => {
  const result = getTopScore(statistics);
  return result == null ? (
    <></>
  ) : index === result ? (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: [1, 0, 1] }}
      transition={{ repeat: Infinity, duration: 1 }}
      className="text-yellow-300"
    >
      TopScore
    </motion.span>
  ) : (
    <></>
  );
};

type Statistics = [{ round: number; wpm: number; accuracy: number }?];
export default function StatisticsTab({
  statistics,
  round,
  finishedTime,
}: {
  round: number;
  finishedTime: string;
  statistics: Statistics;
}) {
  console.log("score list : ", statistics);
  return (
    <>
      <div className="flex w-full flex-col space-y-4">
        <div className="flex w-full justify-center">
          <span className="text-sm text-gray-400 underline sm:text-xl">
            Statistics
          </span>
        </div>
        <div className="text-AAsecondary flex w-full flex-row justify-between px-2 font-mono">
          <div className="text-sm sm:text-base">
            round {round.toString()} :{" "}
          </div>
          <div className="text-sm sm:text-base">{finishedTime} sec</div>
        </div>
      </div>
      <div className="flex flex-col duration-400">
        <div className="overflow-x-auto">
          <div className="inline-block w-full p-1.5 align-middle">
            <div className="overflow-hidden rounded-lg border border-gray-500">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="border border-gray-500 bg-gray-500">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-bold text-gray-300 uppercase"
                    >
                      ROUND
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-bold text-gray-300 uppercase"
                    >
                      Wpm
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-bold text-gray-300 uppercase"
                    >
                      Accuracy
                    </th>
                  </tr>
                </thead>
                <tbody className="text-AAsecondary divide-y divide-gray-200">
                  {statistics
                    .slice(0)
                    .reverse()
                    .map((item, index) => {
                      if (!item) {
                        return null;
                      }
                      return index == 0 ? (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            ease: [0, 0.71, 0.2, 1.01],
                          }}
                        >
                          <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
                            {item.round}
                          </td>
                          <td className="flex flex-col px-6 py-4 text-sm whitespace-nowrap sm:flex-row">
                            <span className="order-1 sm:order-2 sm:pl-2">
                              {isTopScore(index, statistics)}
                            </span>
                            <span>{item.wpm} wpm </span>
                          </td>

                          <td className="px-6 py-4 text-left text-sm whitespace-nowrap">
                            {item.accuracy}%
                          </td>
                        </motion.tr>
                      ) : (
                        <tr key={index}>
                          <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
                            {item.round}
                          </td>
                          <td className="flex flex-col px-6 py-4 text-sm whitespace-nowrap sm:flex-row">
                            <span className="order-1 sm:order-2 sm:pl-2">
                              {isTopScore(index, statistics)}
                            </span>
                            <span>{item.wpm} wpm </span>
                          </td>
                          <td className="px-6 py-4 text-left text-sm whitespace-nowrap">
                            {item.accuracy}%
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
