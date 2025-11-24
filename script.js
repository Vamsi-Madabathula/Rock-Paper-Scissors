// let userScore = 0;
// let computerScor =0;

// const container = document.querySelector(".container")

// const playGame(userChoise){
//     console.log(userChoise)
// }
// container.forEach(val=>{
//     container.addEventListener("click",()=>{ 
//         const userChoise = container.getAttribute("id");
//         playGame(userChoise)

//     });
// });


let userScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll(".container");

const playGame = (userChoice) => {
    console.log("User choice:", userChoice);
};

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const userChoice = btn.getAttribute("id");
        playGame(userChoice);
    });
});
