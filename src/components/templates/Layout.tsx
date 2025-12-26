import clsx from "clsx";
import { useAuth } from "../../hooks/auth/useAuth";
import type { ChildrenProps } from "../../types/ChildrenProps.types";
import { Header } from "../organisms/Header";
import { Loader } from "../atoms/Loader";

interface LayoutProps extends ChildrenProps {
  center?: boolean;
}

export const Layout = ({ center, children }: LayoutProps) => {
  const { isAuthLoading } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white light:bg-neutral-100 light:text-black">
      <Header />
      <main
        className={clsx(
          "flex-1 w-full mx-auto container p-8 flex flex-col mt-20",
          center && "items-center justify-center"
        )}
      >
        {isAuthLoading ? <Loader /> : children}
      </main>
    </div>
  );
};
