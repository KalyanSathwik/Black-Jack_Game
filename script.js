let player = {
    name : "Kalyan", 
    chips : 150
}

let sum = 0
let hasBlackJack = false
let isAlive = false
let cards = []
let message = ""

let messageEl = document.getElementById("message-el")
let sumEl = document.querySelector("#sum-el")
let cardsEl = document.querySelector("#cards-el")
let playerEl = document.getElementById('player-el')
let firsttime = true;

playerEl.textContent = `${player.name}: ${player.chips}`

function getRandomCard(){
    let randomNumber = 1 + Math.floor(Math.random()*13)
    if(randomNumber === 1) return 11;
    else if(randomNumber >= 11) return 10;
    return randomNumber
}
function startGame(){
    if(firsttime == false) return;
    firsttime = false;
    isAlive = true;
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards.push(firstCard)
    cards.push(secondCard)
    sum = firstCard + secondCard
    console.log(cards)
    renderGame()
}
function renderGame(){
if(sum <= 20){
    isAlive = true;
    message = "do you want to draw the card?";
}
else if(sum === 21){
    hasBlackJack = true;
    message = "You've got the black jack!"
}
else{
    isAlive = false
    message = "You are out of the game, Better luck next time!"
}
    cardsEl.textContent = "Cards: "
    for(let i = 0; i < cards.length; i++){
        cardsEl.textContent += cards[i] + " ";
    }
    sumEl.textContent = "Sum: " + sum
    messageEl.textContent = message
}

function newCard(){
    if(isAlive == false || hasBlackJack == true) return 0;
    let newCardValue = getRandomCard()
    cards.push(newCardValue)
    sum+=newCardValue
    sumEl.textContent ="Sum: " + sum
    renderGame()
}

function newGame(){
    isAlive = true;
    hasBlackJack = false;
    firsttime = true
    sum = 0;
    cards = [];
    sumEl.textContent = "Sum: "
    cardsEl.textContent = "Cards: "
}

