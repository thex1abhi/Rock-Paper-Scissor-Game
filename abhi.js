let computerscore = 0;
let userscore = 0;
const choice = document.querySelectorAll(".selected")
const text = document.getElementById("text")

const playerscore=document.getElementById("usersscore") 
 const Cmptscore=document.getElementById("compsscore") 
 

const drawgame = () => {
  text.innerText = "Game was Draw"
  text.style.backgroundColor = "black";
  text.style.color = "white";
}

const Cmpchoice = () => {
  const options = ["rock", "paper", "scissor"]
  const randomindex = Math.floor(Math.random() * 3);
  return options[randomindex];
}
const showWinner = (userWin, Userchoice, computerchoice) => {
  if (userWin) { 
        userscore++;
        playerscore.innerText=userscore;
    text.innerText = `You win ${Userchoice} beats ${computerchoice}`;
    text.style.backgroundColor = "green";
    text.style.color = "white";
  } else { 
   computerscore++;
   Cmptscore.innerText=computerscore;
    text.innerText = `You lose ${Userchoice} cannot beat ${computerchoice}`;
    text.style.backgroundColor = "red";
    text.style.color = "white";
  }

}

const play = (Userchoice) => {
  console.log("user choice =", Userchoice);
  const computerchoice = Cmpchoice();
  console.log("Computer choice =", computerchoice);


  if (Userchoice === computerchoice) {
    drawgame();
  } else {
    let userWin = true;
    if (Userchoice === "rock") {
      userWin = computerchoice === "paper" ? false : true;
    } else if (Userchoice === "paper") {
      userWin = computerchoice === "scissor" ? false : true;
    } else {
      userWin = computerchoice === "rock" ? false : true;
    }
    showWinner(userWin, Userchoice, computerchoice);
  }

};



choice.forEach((choice) => {
  choice.addEventListener("click", () => {
    const Userchoice = choice.getAttribute("id");
    play(Userchoice);
  })
})


