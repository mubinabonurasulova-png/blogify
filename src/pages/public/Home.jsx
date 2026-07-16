import React from "react";
import Hero from "../../components/Hero";
import ChoosePost from "../../components/ChoosePost";
import LatestPost from "../../components/LatestPost";

function Home() {
  return (
    <section>
      <Hero />
      <ChoosePost />
      <LatestPost />
    </section>
  );
}

export default Home;
