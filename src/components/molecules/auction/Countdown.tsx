import { useEffect, useState } from "react";
import { getSecondsLeft } from "../../../utils/calculateTimeLeft";
import clsx from "clsx";

interface CountdownProps {
  endTime: Date;
  className?: string;
}

export const Countdown = ({ endTime, className }: CountdownProps) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(() =>
    getSecondsLeft(endTime)
  );

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      const newSecondsLeft = getSecondsLeft(endTime);
      setSecondsLeft(newSecondsLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  return (
    <span className={clsx("countdown font-mono", className)}>
      <span
        style={
          {
            "--value": Math.floor(secondsLeft / 3600),
            "--digits": 2,
          } as React.CSSProperties
        }
        aria-live="polite"
      >
        10
      </span>
      :
      <span
        style={
          {
            "--value": Math.floor((secondsLeft % 3600) / 60),
            "--digits": 2,
          } as React.CSSProperties
        }
        aria-live="polite"
      >
        24
      </span>
      :
      <span
        style={
          {
            "--value": secondsLeft % 60,
            "--digits": 2,
          } as React.CSSProperties
        }
        aria-live="polite"
      >
        59
      </span>
    </span>
  );
};
