import React from "react";

function Footer() {
  return (
    <footer className="container flex justify-around gap-6 p-8">
      <div className="a">
        <img src="./Link.svg" alt="" />
        <p>
          Create, read, and inspire. Discover amazing stories written by
          talented creators from around the world.
        </p>
      </div>
      <div className="a">
        <h3>Quick Links</h3>
        <a href="#">Home</a>
        <a href="#">Posts</a>
        <a href="#">Login</a>
      </div>
      <div className="a">
        <h3>Connect</h3>
        <img src="./Container.svg" alt="" />
      </div>
    </footer>
  );
}

export default Footer;
