import { useState } from "react";
import GamePage from "./components/GamePage";
import Home from "./components/Home";

function App() {
  const [gameStart, setGameStart] = useState(false);

  const startGame = () => {
    setGameStart((prev) => !prev);
  };
  return( 
  <>
  {gameStart ? <GamePage /> : <Home playGame={startGame}/>}
  </>
  )
}

export default App;
