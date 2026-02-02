import React from "react";

type Props = {
  score: number;
};

const ScoreBadge = ({ score }: Props) => {
  const isStrong = score > 70;
  const isGood = score > 49 && score <= 70;

  const bgClass = isStrong
    ? "bg-badge-green"
    : isGood
      ? "bg-badge-yellow"
      : "bg-badge-red";

  const textClass = isStrong
    ? "text-green-600"
    : isGood
      ? "text-yellow-600"
      : "text-red-600";

  const label = isStrong ? "Strong" : isGood ? "Good Start" : "Needs Work";

  return (
    <div
      className={`inline-flex items-center px-3 py-1 rounded-full ${bgClass}`}
    >
      <p className={`text-sm font-medium ${textClass}`}>{label}</p>
    </div>
  );
};

export default ScoreBadge;
