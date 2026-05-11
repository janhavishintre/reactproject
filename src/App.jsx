
import React from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import useSound from "use-sound";

import Level from './components/Level'
//import './App.css'
//import './index.css'
//import Trial from './components/Trial'
import MusicButton from './components/bgMusic'
import SettingsMenu from './components/settingsMenu'; 
import PauseMenu from './components/pauseMenu';

import click from "./assets/click.mp3";
 
const Home = () => {
  const [playClick] = useSound(click);
  return (
    <div className="flex items-center justify-center w-screen h-screen ">
      
     
      
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl flex flex-col items-center w-200 border-slate-400 border-b-3 ">
        <h1 className="text-6xl font-bold mb-6 text-pink-800">Memory Match </h1>
        <p className="text-gray-600 mb-8 text-center"> Flip the cards, find the pairs, and clear all levels.</p>
       <Link to="/Level">
        <button 
          onClick={playClick}
          className="bg-pink-500  hover:cursor-pointer  hover:scale-105 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-95 border-b-3 border-pink-600"
        >
          Start Game

        </button>
        </Link>
      </div>
      <div>
        
      </div>
      
      

    </div>
  )
}

const App = () => {
  return (
   
    <div className="bg-gradient-to-br from-[#F2F26B] via-[#F274B3] to-[#5592D9] w-screen h-screen">
       <MusicButton />
       <SettingsMenu />
       <PauseMenu />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Level" element={<Level/>} />
      </Routes>

      </div>
    
       
  )
}
export default App