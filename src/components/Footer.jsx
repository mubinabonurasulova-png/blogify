import React from "react";
import { Link } from "react-router-dom";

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
        <Link to={"/"}>Home</Link>
        <Link to={"/postDetail"}>Posts</Link>
        <Link to={"/auth"}>Login</Link>
      </div>
      <div className="a">
        <h3>Connect</h3>
        <img src="./Container.svg" alt="" />
      </div>
    </footer>
  );
}

export default Footer;
