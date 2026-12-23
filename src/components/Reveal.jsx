import React, { useEffect, useRef, useState } from "react";

const Reveal = ({
  children,
  className = "",
  direction = "up",
  delay = 0,
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransforms = {
    up: "translate-y-7 opacity-0",
    down: "-translate-y-7 opacity-0",
    left: "translate-x-7 opacity-0",
    right: "-translate-x-7 opacity-0",
    scale: "scale-95 opacity-0",
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={`transition-all duration-700 will-change-transform ${
        isVisible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : hiddenTransforms[direction] || hiddenTransforms.up
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal;
