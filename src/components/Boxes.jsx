import React, { useEffect, useRef } from "react";
import styles from "./styles.module.scss";
import { mouseEnter, mouseLeave } from "../Animation/Anime";
import gsap from "gsap";
import MorphSVGPlugin from "gsap/MorphSVGPlugin";
gsap.registerPlugin(MorphSVGPlugin);

const Boxes = () => {
  const boxRefs = useRef([]);
  const pathRefs = useRef([]);
  const getDirection = (event, element) => {
    const rect = element.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    const x = event.clientX - rect.left - w / 2;
    const y = event.clientY - rect.top - h / 2;

    const angle = Math.atan2(y, x) * (180 / Math.PI);

    if (angle >= -45 && angle < 45) return "Right";
    if (angle >= 45 && angle < 135) return "Down";
    if (angle >= -135 && angle < -45) return "Up";
    return "Left";
  };

  const animateSvg = (element, direction, mouseAction) => {
    const paths =
      mouseAction === "enter" ? mouseEnter[direction] : mouseLeave[direction];

    gsap.fromTo(
      element,
      { attr: { d: paths.Initial } },
      {
        attr: { d: paths.Final },
        duration: 0.4,
        ease: "cubic-bezier(0.83, 0, 0.17, 1)",
      }
    );
  };

  const handleMouseEnter = (e, index) => {
    const box = boxRefs.current[index];
    if (!box) return;
    animateSvg(pathRefs.current[index], getDirection(e, box), "enter");
  };

  const handleMouseLeave = (e, index) => {
    const box = boxRefs.current[index];
    if (!box) return;
    animateSvg(pathRefs.current[index], getDirection(e, box), "leave");
  };

  useEffect(() => {
    boxRefs.current.forEach((box, index) => {
      if (!box) return;
      const onEnter = (e) => handleMouseEnter(e, index);
      const onLeave = (e) => handleMouseLeave(e, index);

      box.addEventListener("mouseenter", onEnter);
      box.addEventListener("mouseleave", onLeave);

      return () => {
        box.removeEventListener("mouseenter", onEnter);
        box.removeEventListener("mouseleave", onLeave);
      };
    });
  }, []);
  return (
    <div className={styles.MainContainer}>
      {[...Array(5)].map((_, index) => (
        <div
          key={index}
          ref={(el) => (boxRefs.current[index] = el)}
          className={styles.Box}
        >
          <span>Hover Me</span>
          <svg
            viewBox="0 0 100 100"
            className={styles.Svg}
            preserveAspectRatio="none"
          >
            <path
              ref={(el) => (pathRefs.current[index] = el)}
              d="M 100 0 H 100 Q 100 50 100 100 H 100 V 0 z"
              fill="#121212"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default Boxes;
