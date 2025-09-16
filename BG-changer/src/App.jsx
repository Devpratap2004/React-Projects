import React, { useState } from "react";

function App() {
  const [color, setcolor] = useState("red");

  return (
    <div
      className="w-full h-screen duration-300"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-amber-50 px-3 py-2 rounded-3xl">
          <button
          className="outline-2 outline-offset-2 outline-red-500 px-3 py-1 rounded-full font-semibold text-black" style={{backgroundColor: color === "red" ? "white" : "transparent"}} onClick={() => setcolor("red")}
          >Red</button>
          <button
          className="outline-2 outline-offset-2 outline-blue-500 px-3 py-1 rounded-full font-semibold text-black" style={{backgroundColor: color === "red" ? "white" : "transparent"}} onClick={() => setcolor("blue")}
          >Blue</button>
          <button
          className="outline-2 outline-offset-2 outline-yellow-500 px-3 py-1 rounded-full font-semibold text-black" style={{backgroundColor: color === "red" ? "white" : "transparent"}} onClick={() => setcolor("yellow")}
          >Yellow</button>
          <button
          className="outline-2 outline-offset-2 outline-pink-500 px-3 py-1 rounded-full font-semibold text-black" style={{backgroundColor: color === "red" ? "white" : "transparent"}} onClick={() => setcolor("pink")}
          >Pink</button>
          <button
          className="outline-2 outline-offset-2 outline-red-900 px-3 py-1 rounded-full font-semibold text-black" style={{backgroundColor: color === "red" ? "white" : "transparent"}} onClick={() => setcolor("brown")}
          >Brown</button>
          <button
          className="outline-2 outline-offset-2 outline-purple-500 px-3 py-1 rounded-full font-semibold text-black" style={{backgroundColor: color === "red" ? "white" : "transparent"}} onClick={() => setcolor("purple")}
          >Purple</button>
          <button
          className="outline-2 outline-offset-2 outline-green-500 px-3 py-1 rounded-full font-semibold text-black" style={{backgroundColor: color === "red" ? "white" : "transparent"}} onClick={() => setcolor("green")}
          >Green</button>
        </div>
      </div>
    </div>
  );
}

export default App;
