import clsx from "clsx";

interface LoaderProps {
  className?: string;
  variant?: "lg" | "md" | "sm";
}

export const Loader = ({ className, variant = "lg" }: LoaderProps) => {
  return (
    <div className={clsx("flex flex-1 items-center justify-center", className)}>
      <div
        className={clsx({
          lg_loader: variant === "lg",
          md_loader: variant === "md",
          sm_loader: variant === "sm",
        })}
      ></div>
    </div>
  );
};
