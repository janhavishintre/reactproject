
  import { useRef, useState, useEffect } from "react";
  import useSound from "use-sound";

  import { Volume2, VolumeOff } from 'lucide-react';
  import bgmusic from "../assets/bgmusic.mp3";
  import click from "../assets/click.mp3";
  function MusicButton() {

    const audioRef = useRef(new Audio(bgmusic));
    const [isPlaying, setIsPlaying] = useState(false);

    const [playClick] = useSound(click);

    useEffect(() => {

      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;

      return () => {
        audioRef.current.pause();
      };

    }, []);

    const toggleMusic = () => {

      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }

      setIsPlaying(!isPlaying);
    };
    

     //<button  onClick={() => { }} className=" absolute top-5 right-5 rounded-full text-white bg-pink-500 hover:cursor-pointer hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
       //                       <CirclePause className="size-10"/>
         //                 </button>
           //               <button  onClick={() => { }} className=" absolute top-5 right-20 rounded-full text-white bg-pink-500 hover:cursor-pointer hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
             //                 <Settings className="size-10"/>
               //           </button>
                 //         <button className=" relative w-70 h-30 bg-pink-500 hover:cursor-pointer text-white rounded-lg shadow-lg  mt-10" onClick={() => {}}>
                   //         <Volume2 />
                     //         </button>

    return (
      <button className=" absolute top-5 left-5 z-50 rounded-full text-white bg-pink-600 hover:cursor-pointer  hover:scale-105 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                               onClick={() => {
                                 playClick();
                                 toggleMusic();
                               }}>
                        {isPlaying ? <Volume2 className="size-9" /> :<VolumeOff className="size-10"/>} 
                      </button>
    );
  }
  export default MusicButton;