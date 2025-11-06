let movingImage = document.querySelector("#imageDisplay")
let movingImageTwo = document.querySelector("#imageTwoDisplay")
let homeDisplay = document.querySelector("#homeDisplay")
let gameDisplay = document.querySelector("#gameDisplay")
let endGameDisplay = document.querySelector("#endGameDisplay")
let levelChoice = document.querySelector("#level")
let startButton = document.querySelector("#start")
let restartButton = document.querySelector("#restart")
let quitButton = document.querySelector("#quit")
let scoreContainer = document.querySelector("#scoreContainer")
let timerContainer = document.querySelector("#timerContainer")
let scoreDisplay = document.querySelector("#scoreDisplay")
let bestScoreOne = document.querySelector("#bestScoreOne")
let bestScoreTwo = document.querySelector("#bestScoreTwo")
let bestScoreThree = document.querySelector("#bestScoreThree")

let score = 0
let timeout = 0
let points = 0
let originalTime = 30
let time = originalTime
let secondScore = 0
let scoreOne = 0
let scoreTwo = 0
let scoreThree = 0
let speed
let speedTwo
let uncount
let secondGame

function difficultySettings() {
    time = originalTime
    score = 0
    scoreContainer.textContent = score
    clearInterval(speed)
    clearInterval(speedTwo)
    clearInterval(uncount)
    timeout = 3000 - (15 * levelChoice.value)
    points = 50 + (1 * levelChoice.value)
    secondScore = 2500 + (10 * levelChoice.value)
}

function timerDecrease() {
    let minutes = parseInt(time / 60)
    let seconds = parseInt(time % 60)
    if (minutes < 10) {
        minutes = `0${minutes}`
    }
    if (seconds < 10) {
        seconds = `0${seconds}`
    }
    timerContainer.textContent = `${minutes}:${seconds}`
    if (time > 0) {
        time--
    } else if (time === 0) {
        endGame()
    }
}

startButton.addEventListener("click", () => {
    homeDisplay.style.display = "none"
    difficultySettings()
    secondGame = true
    game()
})

restartButton.addEventListener("click", () => {
    endGameDisplay.style.display = "none"
    time = originalTime
    score = 0
    scoreContainer.textContent = score
    clearInterval(speed)
    clearInterval(speedTwo)
    clearInterval(uncount)
    movingImage.removeEventListener("click", scoreCount)
    secondGame = true
    game()
})

quitButton.addEventListener("click", () => {
    timerContainer.textContent = "00:00"
    endGameDisplay.style.display = "none"
    homeDisplay.style.display = "block"
})

function scoreCount() {
    scoreMusicPlay()
    score += points
    scoreContainer.textContent = score
    if (score >= secondScore && secondGame) {
        gameTwo()
        secondGame = false
    }
}

function scoreCountTwo() {
    scoreMusicPlay()
    score += (points * 2)
    scoreContainer.textContent = score
}

function game() {
    gameMusicPlay()
    timerDecrease()
    uncount = setInterval(timerDecrease, 1000)
    movingImage.style.display = "block"
    randomMovement()
    movingImage.addEventListener("click", scoreCount)
    speed = setInterval(() => {
        randomMovement()
    }, timeout)
}

function gameTwo() {
    let timeoutTwo = timeout - 500
    movingImageTwo.style.display = "block"
    randomMovementTwo()
    movingImageTwo.addEventListener("click", scoreCountTwo)
    speedTwo = setInterval(() => {
        randomMovementTwo()
    }, timeoutTwo)
}

function randomMovement() {
    movingImage.style.top = parseInt(Math.random() * (window.innerHeight - 300)) + "px"
    movingImage.style.left = parseInt(Math.random() * (window.innerWidth - 100)) + "px"
}

function randomMovementTwo() {
    movingImageTwo.style.top = parseInt((Math.random() * (window.innerHeight - 300)) + 150) + "px"
    movingImageTwo.style.left = parseInt(Math.random() * (window.innerWidth - 100)) + "px"
}

function endGame() {
    time = originalTime
    clearInterval(speed)
    clearInterval(speedTwo)
    clearInterval(uncount)
    gameMusicStop()
    movingImage.style.display = "none"
    movingImageTwo.style.display = "none"
    endGameDisplay.style.display = "block"
    scoreDisplay.textContent = `Vous avez marqué ${score} points.`
    bestScoreSave()
}

function gameMusicPlay() {
    let audioGame = document.querySelector("#audioGame")
    audioGame.play()
}

function gameMusicStop() {
    audioGame.pause()
    audioGame.currentTime = 0
}

function scoreMusicPlay() {
    let audioScore = document.querySelector("#audioScore")
    audioScore.play()
}

function bestScoreSave() {
    if (score > scoreOne) {
        scoreThree = scoreTwo
        bestScoreThree.textContent = `${scoreTwo} points`
        scoreTwo = scoreOne
        bestScoreTwo.textContent = `${scoreOne} points`
        scoreOne = score
        bestScoreOne.textContent = `${score} points`
    } else if (score <= scoreOne && score > scoreTwo) {
        scoreThree = scoreTwo
        bestScoreThree.textContent = `${scoreTwo} points`
        scoreTwo = score
        bestScoreTwo.textContent = `${score} points`
    } else if (score <= scoreTwo && score > scoreThree) {
        scoreThree = score
        bestScoreThree.textContent = `${score} points`
    }
}
