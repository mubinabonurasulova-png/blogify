import React from "react";
import ChooseCard from "./ChooseCard";

function ChoosePost() {
  return (
    <section class="container two-section flex justify-center items-center p-8">
      <h2>Why Choose Blogify?</h2>
      <p>
        Built with modern technologies and best practices to provide the best
        blogging experience.
      </p>
      <div class="two-section-boxs">
        <ChooseCard />
      </div>
    </section>
  );
}

export default ChoosePost;
