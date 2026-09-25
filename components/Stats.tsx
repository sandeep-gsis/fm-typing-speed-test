const Stats = ({
  wpm = 0,
  accuracy = 0,
  time = 0,
  difficulty = "easy",
  mode = "passage",
}) => {
  return (
    <div>
      <div className="flex gap-8">
        <p className="lg:border-r border-r-neutral-600 pr-6">
          <span className="text-neutral-400 mr-4">WPM:</span>{" "}
          <span>{wpm}%</span>
        </p>
        <p className="lg:border-r border-r-neutral-600 pr-6">
          <span className="text-neutral-400 mr-4">Accuracy:</span>{" "}
          <span>{accuracy}%</span>
        </p>
        <p className="pr-6">
          <span className="text-neutral-400 mr-4">Time:</span>{" "}
          <span>{time}%</span>
        </p>
      </div>
    </div>
  );
};

export default Stats;
