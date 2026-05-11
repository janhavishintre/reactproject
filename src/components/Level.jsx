import React, { useState, useEffect } from 'react';

import useSound from "use-sound";
import matched from "../assets/matched.mp3";
import wrong from "../assets/wrong.mp3";
import click from "../assets/click.mp3";
import gameover from "../assets/gameover.mp3";
import levelUp from '../assets/levelup.mp3';



const emojiList = [
 { id: 1, char: "🍕" }, { id: 2, char: "🍔" }, { id: 3, char: "🍣" },
  { id: 4, char: "🌮" }, { id: 5, char: "🍦" }, { id: 6, char: "🍩" },
  { id: 7, char: "🎀" }, { id: 8, char: "🍓" }, { id: 9, char: "🥨" },
  { id: 10, char: "🍱" }, { id: 11, char: "🚀" }, { id: 12, char: "💻" },
  { id: 13, char: "🎮" }, { id: 14, char: "🎸" }, { id: 15, char: "📸" },
  { id: 16, char: "🎨" }, { id: 17, char: "🎧" }, { id: 18, char: "💡" },
  { id: 19, char: "⌚" }, { id: 20, char: "✈️" }, { id: 21, char: "🎶" },
  { id: 22, char: "💖" }, { id: 23, char: "💙" }, { id: 24, char: "💜" },
  { id: 25, char: "💕" }, { id: 26, char: "💛" }, { id: 27, char: "🤍" },
  { id: 28, char: "🖤" }, { id: 29, char: "💔" }, { id: 30, char: "✨" }
];

const LEVEL_CONFIG = {
  1: { emojiCount: 3, moves: 5, gridClass: "grid-cols-3" },
  2: { emojiCount: 4, moves: 10, gridClass: "grid-cols-4" },
  3: { emojiCount: 6, moves: 15, gridClass: "grid-cols-4" },
  4: { emojiCount: 10, moves: 25, gridClass: "grid-cols-5" },
  5: { emojiCount: 12, moves: 30, gridClass: "grid-cols-6" }
};


const Level = () => {
  const [playMatched] = useSound(matched); 
  const [playWrong] = useSound(wrong);
  const [playClick] = useSound(click);
  const [playGameOver] = useSound(gameover);
  const [playLevelUp] = useSound(levelUp);

  const [level, setLevel] = useState(1);
  const [cards, setCards] = useState([]);
  const [opened, setOpened] = useState([]);
  const [solved, setSolved] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const currentConfig = LEVEL_CONFIG[level] || LEVEL_CONFIG[1];
  const hasNextLevel = !!LEVEL_CONFIG[level + 1];

  const initializeGame = (targetLevel = level) => {
    const config = LEVEL_CONFIG[targetLevel];
    const randomSelection = [...emojiList]
      .sort(() => 0.5 - Math.random())
      .slice(0, config.emojiCount);
    
    const pairChars = [...randomSelection, ...randomSelection]
      .map(item => item.char)
      .sort(() => 0.5 - Math.random());
    
    setCards(pairChars);
    setSolved([]);
    setOpened([]);
    setMoves(0);
    setGameOver(false);
    setLevel(targetLevel);
  };

  useEffect(() => {
    initializeGame();

  }, []);

  useEffect(() => {
    if (opened.length === 2) {
      const [index1, index2] = opened;
      if (cards[index1] === cards[index2]) {
        console.log("MATCHED");
        playMatched();
        setSolved((prev) => [...prev, cards[index1]]);
         
      }
      else {

      console.log("WRONG");

      playWrong();

    }
      const timer = setTimeout(() => setOpened([]), 700);
      
      setMoves((m) => {
        const newMoves = m + 1;
        const isLastMatch = cards[index1] === cards[index2] && solved.length + 1 === currentConfig.emojiCount;
        if (newMoves >= currentConfig.moves && !isLastMatch) {
          setGameOver(true);
          playGameOver();
        }
        return newMoves;
      });
      return () => clearTimeout(timer);
    }
  }, [opened]);

  const handleClick = (index) => {
    if (gameOver || opened.length === 2 || opened.includes(index) || solved.includes(cards[index])) return;
    playClick();
    setOpened((prev) => [...prev, index]);
  };

  const isLevelCleared = solved.length === currentConfig.emojiCount;
useEffect(() => {

  if (isLevelCleared && !gameOver) {

    playLevelUp();

  }
},[isLevelCleared, gameOver, playLevelUp]);

  return (
    <>
    <div>
        
        </div>
    <div className="bg-gradient-to-br from-[#F2F26B] via-[#F274B3] to-[#5592D9] w-screen flex items-center justify-center p-4 min-h-screen ">
    <div className=" flex flex-col  items-center justify-center w-200 min-h-170 rounded-lg shadow-lg bg-white text-white  font-font">
      <div className="text-center m-8">
        <h1 className=" pt-1 text-5xl font-black text-pink-800 tracking-widest uppercase">Level {level}</h1>
        <div className=" p-7 justify-center mt-2 text-2xl text-slate-400 ">
          ❤️: <span className={moves >= currentConfig.moves - 3 ? " justify center text-red-500 font-bold" : "text-green-400"}>{currentConfig.moves - moves}</span> 
        </div>
      </div>

      <div className={`grid ${currentConfig.gridClass} gap-3 md:gap-4`}>
        {cards.map((emojiChar, index) => {
          const isFlipped = opened.includes(index) || solved.includes(emojiChar);
          const isSolved = solved.includes(emojiChar);
          return (
            <div
              key={`${level}-${index}`}
              onClick={() => handleClick(index)}
              className="w-16 h-16 md:w-24 md:h-24 cursor-pointer [perspective:1000px]"
            >
              <div className={`relative w-full h-full duration-500 [transform-style:preserve-3d] ${isFlipped ?   '[transform:rotateY(180deg)]' : ''}`}>
                <div className="absolute inset-0 bg-pink-600  hover:scale-105 hover:bg-pink-700 rounded-xl flex items-center justify-center [backface-visibility:hidden] border-2 border-pink-800/60 shadow-lg text-xl font-bold">?</div>
                <div className={`absolute inset-0 rounded-xl flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden] text-3xl md:text-5xl shadow-xl transition-colors ${isSolved ? 'bg-emerald-500 border-4 border-emerald-300' : 'bg-white border-2 border-gray-300  '}`}>
                  {emojiChar}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      
      {isLevelCleared && !gameOver && (
        <div className="fixed inset-0 bg-gradient-to-br from-[#F2F26B] via-[#F274B3] to-[#5592D9] flex items-center justify-center z-50 p-4">
          <div className="text-center bg-white p-10 rounded-3xl border-2 border-gray-500 shadow-2xl max-w-sm w-full">
            <h3 className="text-5xl font-bold text-pink-800 mb-2" > Level Cleared🎉</h3>
            <p className="text-slate-500 mb-8 text-xl">Completed in {moves} moves.</p>
            
            <div className="flex flex-col gap-4">
              <button 
               
                onClick={() => {
                  initializeGame(level);
                  playClick();
                  
                }}
                className="bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold transition-all active:scale-95 border-b-4 border-indigo-800"
              >
                REPLAY LEVEL {level}
              </button>
              
              <button 
                onClick={() => {
                  if (hasNextLevel) {
                    initializeGame(level + 1);
                  
                  } else {
                    initializeGame(1);
                  }
                }}
                className="bg-green-500 hover:bg-green-400 text-white py-4 rounded-xl font-black text-lg transition-all active:scale-95 border-b-4 border-green-700"
              >
                {hasNextLevel ? `NEXT: LEVEL ${level + 1}` : 'RESTART FROM LEVEL 1'}
              </button>
            </div>
          </div>
        </div>
      )}

     
      {gameOver && (
        <div className="fixed inset-0 bg-gradient-to-br from-[#F2F26B] via-[#F274B3] to-[#5592D9] flex items-center justify-center z-50 p-4">
          <div className="text-center bg-white p-10 rounded-3xl border-2 border-gray-400 shadow-2xl">
            <h2 className="text-5xl font-bold text-red-800 mb-2">GAME OVER</h2>
            <p className="text-slate-500 mb-8 text-lg">You ran out of moves!</p>
            <button 
              onClick={() => {
                initializeGame(level);
                playClick();
              }}
              className="bg-red-500 hover:bg-red-600  border--b-2 border-red-700 text-white text-xl px-12 py-4 rounded-2xl font-black transition-transform active:scale-95 shadow-lg"
            >
              TRY AGAIN
            </button>
          </div>
        </div>
      )}
    </div>
    </div>
    </>
  );
};

export default Level;