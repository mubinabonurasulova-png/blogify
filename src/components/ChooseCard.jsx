import React from "react";
import { CardChoose } from "../data/Choose";

function ChooseCard() {
  return (
    <div className=" grid grid-cols-1 mt-13 md:grid-cols-3 gap-6">
      {CardChoose.map((item, index) => (
        <div
          key={index}
          className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow"
        >
          <div className="bg-indigo-100 w-12 h-12 flex items-center justify-center rounded-lg mb-4">
            <img src={item.img} alt={item.span} className="w-6 h-6" />
          </div>

          <h3 className="text-lg font-semibold mb-2">{item.span}</h3>

          <p className="text-gray-600">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export default ChooseCard;
