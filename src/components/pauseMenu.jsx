import { useState } from "react";
import useSound from "use-sound";

import { CirclePause, CirclePlay } from "lucide-react";
import click from "../assets/click.mp3";
function PauseMenu() {

  const [paused, setPaused] = useState(false);
  const [playClick] = useSound(click);
  return (
    <>
    
      
      <button
        onClick={() => {
          playClick();
          setPaused(true);
        }}
        className="
          absolute top-5 right-35 z-50 rounded-full text-white bg-pink-600 hover:cursor-pointer hover:scale-105 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        "
      >
        <CirclePause className="size-10" />
        
      </button>

      
      {paused && (
        <div
          className=" fixed inset-0 z-50 bg-black/70 flex flex-col items-center justify-center"
        >

          <h1 className="text-6xl  font-font font-black text-white mb-10">
            Game Paused ⏸️
          </h1>

          <button
            onClick={() => {
              playClick();
              setPaused(false);
            }}
            className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white text-2xl font-bold
              px-8 py-4 rounded-2xl  shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <CirclePlay  className="size-10"/>
            
            Resume Game
          </button>

        </div>
      )}

    </>
  );
}

export default PauseMenu;