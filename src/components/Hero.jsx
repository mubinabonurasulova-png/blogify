import React from "react";
import Button from "./Button";

function Hero() {
  return (
    <div class="container flex justify-center items-center p-8 back">
      <div class="one-section-text">
        <h1>
          Create, Read, <span>Inspire.</span>
        </h1>
        <p>
          Discover stories written by amazing people. Share your knowledge and
          inspire others with your unique perspective.
        </p>
        <div class="a-button">
          <Button text={"Explore Posts ->"} variant={"second"} />
          <Button text={"Get Started"} variant={"third"} />
        </div>
      </div>
      <div>
        <img class="main-img" src="./img1.svg" alt="img" />
      </div>
    </div>
  );
}

export default Hero;
