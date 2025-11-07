import { useAuth } from "../../hooks/auth/useAuth";
import { useInitAuth } from "../../hooks/auth/useInitAuth";
import type { ChildrenProps } from "../../types/ChildrenProps.types";
import { Header } from "../organisms/Header";

export const Layout = ({ children }: ChildrenProps) => {
  const { isAuthLoading } = useAuth();
  useInitAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <Header />
      <main className="flex-1 w-full mx-auto container px-4 py-12 flex flex-col">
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
