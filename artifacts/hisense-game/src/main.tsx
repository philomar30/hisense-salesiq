import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const apiBase = (import.meta.env.VITE_API_URL as string) ?? "";
if (apiBase) {
  const origFetch = window.fetch.bind(window);
  window.fetch = (input, init?) => {
    if (typeof input === "string" && input.startsWith("/api/")) {
      return origFetch(apiBase + input, init);
    }
    return origFetch(input, init);
  };
}

createRoot(document.getElementById("root")!).render(<App />);
