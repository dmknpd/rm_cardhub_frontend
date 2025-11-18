import clsx from "clsx";

interface LoaderProps {
  className?: string;
  variant?: "app" | "button";
}

export const Loader = ({ className, variant = "app" }: LoaderProps) => {
  return (
    <div className={clsx("flex flex-1 items-center justify-center", className)}>
      <div
        className={clsx(variant === "app" ? "app_loader" : "button_loader")}
      ></div>
    </div>
  );
};
