import React from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

function Navbar() {
  return (
    <nav className="container flex items-center justify-between p-6">
      <img src="./Link.svg" alt="" />
      <div className="hidden md:flex items-center gap-12">
        <Link to={"/"}>Home</Link>
        <Link to={"/postDetail"}>Posts</Link>
        <Link to={"/auth"}>
          <Button text="Login" variant={"primary"} />
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
