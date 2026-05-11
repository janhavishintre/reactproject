import { useState } from "react";
import useSound from "use-sound";


import { Settings, House } from "lucide-react";
import { useNavigate } from "react-router-dom";
import click from "../assets/click.mp3";
function SettingsMenu() {

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [playClick] = useSound(click);

  const [soundOn, setSoundOn] = useState(true);

  return (
    <div >

     
      <button
        onClick={() => {
          playClick();
          setOpen(!open);
        }}
        className="absolute top-5 right-20 z-50 rounded-full text-white bg-pink-600  hover:scale-105 hover:cursor-pointer hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <Settings className="size-10" />
      </button>

  
      {open && (
        <div
          className="
            absolute top-16 right-0
            w-52
            bg-white
            rounded-2xl
            shadow-2xl
            p-3
            flex flex-col gap-2
            animate-in fade-in zoom-in
          "
        >

          
          <button
            onClick={() => navigate("/")}
            className="
              flex items-center gap-3
              px-4 py-3
              rounded-xl
              hover:bg-pink-100
              transition-all duration-200
              text-gray-700 font-semibold
              cursor-pointer
            "
          >
            <House size={22} />
            Back To Menu
          </button>
          
        </div>
      )}

    </div>
  );
}

export default SettingsMenu;