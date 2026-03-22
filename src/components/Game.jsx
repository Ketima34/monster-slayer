import React, { useState, useEffect } from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS


// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
    
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  const [gameOver, setGameOver] = useState(false);
const [winner, setWinner] = useState("");
  const [Status , SetStatus] = useState("")
  const [PlayerHP , SetPlayerHP] = useState(100)
  const [MOnster , SetMonsterHP] = useState(100)
 const [special, setSpecial] = useState(3);
  const [log, setLog] = useState([]);



  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  
useEffect(() => {
  if (Status === "ATTACK") handleAttack();
  if (Status === "HEAL") handleHeal();
  if(Status ==="SPECIAL") handleSpecialATTACk();
  if(Status ==="KILL") handleKill();
}, [Status]);

useEffect(() => {
  if (PlayerHP <= 0) { setGameOver(true); setWinner("monster"); }
  if (MOnster <= 0) { setGameOver(true); setWinner("player"); }
}, [PlayerHP, MOnster]);
  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  function handleAttack() {
  const damage = getRandomValue(5, 15);
  const Mdamage = getRandomValue(5,11);
  SetMonsterHP(prev => Math.max(0, prev - damage));
  SetPlayerHP(Pprev => Math.max(0, Pprev - Mdamage))
  setLog(prev => [...prev, createLogAttack(true, damage)]);
  setLog(prev => [...prev, createLogAttack(true, Mdamage)]);
  SetStatus(""); 
} 
  function handleHeal(){
    const heal = getRandomValue(5,11);
    const damage = getRandomValue(5,11);
   SetPlayerHP(before => Math.min(100, before + heal));
  SetPlayerHP(before => Math.max(0, before - damage));

    setLog(before => [...before, createLogHeal(true, heal)]);
    setLog(before => [...before, createLogAttack(true, damage)]);
    SetStatus(""); 

  }
 function handleSpecialATTACk() {
  if (special <= 0) return; 
  const Pdamage = getRandomValue(10, 20);
  const Mdamage = getRandomValue(5, 11);
  SetMonsterHP(Mprev => Math.max(0, Mprev - Pdamage));
  SetPlayerHP(Pprev => Math.max(0, Pprev - Mdamage));
  setSpecial(prev => prev - 1); 
  setLog(prev => [...prev, createLogAttack(true, Pdamage)]);
  setLog(prev => [...prev, createLogAttack(false, Mdamage)]);
  SetStatus(""); 
}

 function handleKill() {
  const damage = 100;
  SetPlayerHP(prev => Math.max(0, prev - damage));
setLog(prev => [...prev, { isPlayer: true, isDamage: true }]);

} 

function handleNewGame() {
  SetPlayerHP(100);
  SetMonsterHP(100);
  setSpecial(3);
  setLog([]);
  setGameOver(false);
  setWinner("");
  SetStatus("");
}
  function Entity ({EntityName ,HP}){
    return(
  <section className="container">
      <h2>{EntityName}</h2>
      <div className="healthbar">
        <div style={{width:`${HP}%`}} className="healthbar__value"></div>
      </div>
    </section>

    )
  }



  return (
    <>
         <Entity EntityName= "MONSTER" HP= {MOnster}/>
         <Entity EntityName="YOUR HEATH" HP ={PlayerHP}/>
         <section id="controls" style={{display:" grid-template-columns: 1fr 1fr"}}>
           <button onClick={()=> SetStatus ("ATTACK")}>ATTACK</button>
           <button onClick={()=> SetStatus("SPECIAL")}>SPECIAL</button>
           <button onClick={()=> SetStatus ("HEAL")}>HEAL</button>
           <button onClick={()=> SetStatus("KILL")}>KILL</button>
         </section>
         {gameOver && (
  <section className="container">
    <h2>Game Over!</h2>
    {winner === "monster" && <h3>You lost!</h3>}
    {winner === "player" && <h3>You won!</h3>}
    <button onClick={handleNewGame}>Start New Game</button>
  </section>
)}
       <section id="log" className="container">
  <h2>Battle Log</h2>
  <ul>
    {log.map((entry, index) => (
      <li key={index}>
        <span>{entry.isPlayer ? "Player" : "Monster"}</span>
        {entry.isDamage
          ? <span> attacks for <span className="log--damage">{entry.text}</span></span>
          : <span> heals for <span className="log--heal">{entry.text}</span></span>
        }
      </li>
    ))}
  </ul>
</section>
        
    </>
  )
}

 
 

export default Game;
