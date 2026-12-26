import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    document.title = "Ninaivu Handmades | Scan Your Memories";
  }, []);

  return (
    <iframe
      src="/index.html"
      title="Ninaivu Handmades"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
        backgroundColor: "#f7f1e5",
      }}
    />
  );
}
