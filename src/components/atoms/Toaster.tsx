import { Toaster } from "react-hot-toast";

export const AppToaster = () => (
  <Toaster
    position="top-right"
    toastOptions={{
      duration: 5000,
      style: {
        background: "oklch(37.3% 0.034 259.733)",
        color: "#fff",
        borderRadius: "6px",
        width: "300px",
      },
      success: { iconTheme: { primary: "#22c55e", secondary: "#1f2937" } },
      error: { iconTheme: { primary: "#ef4444", secondary: "#1f2937" } },
    }}
    containerStyle={{
      top: 55,
    }}
  />
);
