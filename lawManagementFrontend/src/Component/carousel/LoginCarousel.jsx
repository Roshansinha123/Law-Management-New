import React, { useEffect } from "react";
import Carousel from "./Carousel";
import low5 from "../../assets/images/low5.png";
import low4 from "../../assets/images/low4.png";
import low6 from "../../assets/images/low6.png";

const LoginCarousel = () => {
  const slides = [
    {
      image: low4,
      name: "Revolutionizing Justice",
      text: "Explore progressive judicial reforms aimed at ensuring fairness, efficiency, and accessibility in the legal system.",
    },
    {
      image: low5,
      name: "Empowering the Courts",
      text: "Discover innovative legal practices that strengthen the rule of law and promote justice for all.",
    },
    {
      image: low6,
      name: "Justice for the Future",
      text: "Unveil the future of judicial systems with cutting-edge technologies and reforms designed to ensure impartiality and transparency.",
    },
  ].map((data) => {
    return (
      <div className="h-screen w-full relative" key={data.name}>
        <img
          src={data.image}
          className="h-full w-full object-cover object-center"
          alt={data.name}
        />
        <div className="absolute px-8 py-24 top-0 left-0 h-full w-full flex flex-col justify-end items-start text-white bg-black/50 gap-4">
          <h2 className="text-2xl font-bold text-white">{data.name}</h2>
          <h2 className="max-w-xs text-white">{data.text}</h2>
        </div>
      </div>
    );
  });

  useEffect(() => { }, []);

  return (
    <div className="w-full overflow-hidden flex flex-col justify-evenly items-center col-span-2">
      <div className="h-screen w-full loginpage relative">
        <Carousel data={slides} setnum={1} setmode="fadeout" />
      </div>
    </div>
  );
};

export default LoginCarousel;
