import React, { useState } from "react";
import RollDice from "./RollDice";
import Rules from "./Rules";
import ScoreBar from "./ScoreBar";

function GamePage() {
  const [val, setVal] = useState("");
  const [tScore, setTScore] = useState(0);
  const [err, setErr] = useState("hidden");
  const [currImage, setCurrImage] = useState(1);
  const [rules, setRules] = useState(true)

  function handleImage() {
    if (!val) {
      setErr("block")
      return};
    if (val) {
      let rndmNum = Math.floor(Math.random() * 6 + 1);
      setCurrImage(rndmNum);
      setVal("");
      if (val === rndmNum) {
        setTScore((prev) => prev + rndmNum);
      } else {
        setTScore((prev) => prev - 1);
      }
    }
  }

  function handleReset() {
    setTScore(0);
    setVal("");
    setCurrImage(1);
  }

  function showRules(){
    setRules((prev) => !prev)
  }

  return (
    <div>
      <ScoreBar val={val} setVal={setVal} total={tScore} err={err} setErr={setErr}/>
      <RollDice
        currImage={currImage}
        changeImage={handleImage}
        reset={handleReset}
        rules={rules}
        setRules={showRules}

      />
      <Rules rules={rules}/>
    </div>
  );
}

export default GamePage;
