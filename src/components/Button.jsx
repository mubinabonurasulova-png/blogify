import React from "react";

function Button({ text, variant }) {
  const variants = {
    primary: "bg-[#4346EF] text-white",
    second: "bg-[linear-gradient(to_right,#8524e5,#4346ef)] text-white",
    third: "bg-white text-gray-900 border border-gray-300",
  };

  return (
    <button
      className={`${variants[variant]} w-full max-[140px] px-5 py-2.5 flex items-center justify-center rounded-2xl font-medium transition hover:opacity-90`}
    >
      {text}
    </button>
  );
}

export default Button;
