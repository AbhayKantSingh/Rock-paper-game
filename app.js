const buttons = document.querySelectorAll(".card")
const options = ["rock","paper","scissors"]
const resulttext = document.querySelector(".result-text").firstElementChild
let score = 0
const score_element = document.querySelector(".scorenumber")
const user_res = document.querySelector(".user").lastElementChild.firstElementChild
const house_res = document.querySelector(".house").lastElementChild.firstElementChild


buttons.forEach(btn => {
    btn.addEventListener("click" ,(event)=>{
        const userSelect = event.currentTarget.dataset.choice
        const userImage = event.currentTarget.firstElementChild.getAttribute("src")
        const houseselect = housecard()
        const winner = checkWinner(userSelect,houseselect)
        showScore(winner,userSelect,houseselect)
    })
});



function housecard(){
    const randnumber= Math.floor(Math.random()*3)
    const housechoice = options[randnumber]
    
    return housechoice
}

function checkWinner(user, house) {
    if (user === house) {
        return "draw";
    }
    else if (user === "rock" && house === "paper") {
        return "house";
    }
    else if (user === "rock" && house === "scissors") {
        return "user";
    }
    else if (user === "paper" && house === "rock") {
        return "user";
    }
    else if (user === "paper" && house === "scissors") {
        return "house";
    }
    else if (user === "scissors" && house === "paper") {
        return "user";
    }
    else if (user === "scissors" && house === "rock") {
        return "house";
    }
}

function showScore(winner,user_c,house_c){
    document.querySelector(".game").classList.add("hide")
    document.querySelector(".result").classList.remove("hide")
    user_res.setAttribute("src",`./images/icon-${user_c}.svg`)
    house_res.setAttribute("src",`./images/icon-${house_c}.svg`)


    if(winner == "draw"){
        resulttext.innerHTML = "It's A Draw"
    }
    else if(winner== "user"){
        score += 1
        resulttext.innerHTML = "YOU WIN"
        score_element.innerHTML = score

    }
    else{
        resulttext.innerHTML = "YOU LOOSE"
    }
   

}

const play_again = document.querySelector("button")
play_again.addEventListener("click",()=>{
    document.querySelector(".result").classList.add("hide")
    document.querySelector(".game").classList.remove("hide")
})

