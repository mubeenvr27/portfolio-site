"use client";

import Lottie from "lottie-react";

const AnimationLottie = ({ animationPath, width = "95%" }) => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationPath,
    style: {
      width: width,
    },
  };

  if (!animationPath) {
    console.warn("Animation path is missing!");
    return null; // or a placeholder
  }

  return <Lottie {...defaultOptions} />;
};

export default AnimationLottie;