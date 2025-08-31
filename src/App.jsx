import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import Boxes from "./components/Boxes";

const App = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 900);
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 900);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <div>
      {isDesktop ? (
        <div className={styles.DesktopContainer}>
          <Boxes />
        </div>
      ) : (
        <div className={styles.MobileContainer}>
          Open in Desktop for the Demo.
        </div>
      )}
    </div>
  );
};

export default App;
