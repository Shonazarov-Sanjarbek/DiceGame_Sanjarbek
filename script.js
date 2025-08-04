//  buttons
const btnRoll = document.querySelector('.btn--roll')
const btnNew = document.querySelector('.btn--new')
const btnHold = document.querySelector('.btn--hold')

//  dice image
const diceImg = document.querySelector('.dice')
diceImg.style.display = 'none'

//  variables
let currentScore = 0
let activePlayer = 0
let score = [0, 0]
let gameOver = true

const switchPlayer = () => { // bunda o'yinchi almashadi ya'ni rolldice button bosilganda 1 chiqsa, va hold button bosilganda keyingi o'yinchiga navbat beriladi
    currentScore = 0 
        document.getElementById(`current--${activePlayer}`).textContent = currentScore
        activePlayer = activePlayer === 0 ? 1 : 0 // ternary operatori orqali o'yinchilar navbatini o'tqazadi
        document.querySelector('.player--0').classList.toggle('player--active') // toggleni vazifasi active bor bo'lsa olib tashlaydi yo'q bo'lsa qo'shadi.
        document.querySelector('.player--1').classList.toggle('player--active')
}


//  roll button bosilganda
btnRoll.addEventListener('click', () => {
   if(gameOver){ 
    diceImg.style.display = 'block'

    const random = Math.floor(Math.random() * 6 + 1) // (Math.random)da birinchi 0 dan 1 gacha ixtiyoriy raqam tanlanib olinadi va 6 ko'paytiriladi (Math.floor)da esa sonning butun qismi chiqariladi 2.9 = 2 ko'rinishadi.
    diceImg.src = `./dice-${random}.png`

    if (random !== 1) {
        currentScore += random // bu operatorda chiqqan randomni raqamlar qo'shilib boradi
        document.getElementById(`current--${activePlayer}`).textContent = currentScore  // bunda qo'shilgan raqamlar o'yinchi hisobida chiqadi.
    }else{   
        switchPlayer()
    }}

})


//  hold button bosilganda
btnHold.addEventListener('click', () => {
    if(gameOver){
    score[activePlayer] += currentScore // bu orqali pasda to'plangan qiymatlarni tepadagi hisobga qo'shib beradi
    document.getElementById(`score--${activePlayer}`).textContent = score[activePlayer] // qo'shgan hisobni ekranda chiqarib beradi.
    if (score[activePlayer] >= 100) {
        document.querySelector(`.player--${activePlayer}`).classList.add('player--winner')
        gameOver = false
    }else(
        switchPlayer()   
    )}
})


//  new button bosilganda
btnNew.addEventListener('click', () => {
    diceImg.style.display = 'none'
    gameOver = true
    document.getElementById(`current--0`).textContent = 0
    document.getElementById(`current--1`).textContent = 0
    document.getElementById(`score--0`).textContent = 0
    document.getElementById(`score--1`).textContent = 0
    document.querySelector('.player--0').classList.remove('player--winner')
    document.querySelector('.player--1').classList.remove('player--winner')
    document.querySelector('.player--1').classList.remove('player--active')
    document.querySelector('.player--0').classList.add('player--active')
})

