import clsx from "clsx";
import { useAuth } from "../../hooks/auth/useAuth";
import type { ChildrenProps } from "../../types/ChildrenProps.types";
import { Header } from "../organisms/Header";

interface LayoutProps extends ChildrenProps {
  center?: boolean;
}

export const Layout = ({ center, children }: LayoutProps) => {
  const { isAuthLoading } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <Header />
      <main
        className={clsx(
          "flex-1 w-full mx-auto container px-4 py-12 flex flex-col",
          center && "items-center justify-center"
        )}
      >
        {isAuthLoading ? (
          <div className="flex flex-1 items-center justify-center">
            <div className="app_loader"></div>
          </div>
        ) : (
          children
        )}
      </main>
    </div>
  );
};
