import { useEffect, useState } from "react";
import { getSecondsLeft } from "../../../utils/calculateTimeLeft";
import clsx from "clsx";

interface CountdownProps {
  endTime: Date;
  onEnd?: () => void;
  className?: string;
}

export const Countdown = ({ endTime, onEnd, className }: CountdownProps) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(() =>
    getSecondsLeft(endTime)
  );

  useEffect(() => {
    if (secondsLeft <= 0) {
      onEnd?.();
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft(getSecondsLeft(endTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft, endTime, onEnd]);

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
