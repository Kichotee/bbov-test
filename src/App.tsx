/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";

import "@/App.css";
import AppRoutes from "./routes";
import { AppProvider } from "./provider";
import "./styles.css";
import { keepTheme } from "./utils/theme";
function App() {
  // (AppRoutes())
  const [className, setClassName] = useState("theme-dark");
  useEffect(() => {
    keepTheme(setClassName);
  }, []);

  // useEffect(()=>{
  //   console.log( document.documentElement.classList)

  // },[localStorage.getItem("theme")])
  return (
    <div className="root">
      <div className="text-text-main  dark:text-white/70  min-h-screen">
        <AppProvider>
          <AppRoutes />
        </AppProvider>
      </div>
    </div>
  );
}

export default App;
