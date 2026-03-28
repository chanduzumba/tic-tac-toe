const cellElements = document.querySelectorAll('.cell')
const button = document.querySelector('.reset')
const winningMsg = document.querySelector('.status')

let circleTurn = false

//adding event listener to cell
cellElements.forEach(cell => {
    cell.addEventListener('click', handleClick, {once: true})
})

function handleClick(e) {
    const cell = e.target
    console.log(cell)
    currentClass = circleTurn ? 'circle' : 'x'
    cell.classList.add(currentClass)
    if(!testWinning(currentClass)) {
        checkDraw()
    }
    circleTurn = !circleTurn
}

const winningCodes = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
]

function testWinning(currentClass) {
    const win = winningCodes.some((cellRow) => {
        return cellRow.every((cellIndex) => {
            return cellElements[cellIndex].classList.contains(currentClass)
        })
    })
    if(win) {
        winningMsg.children[0].innerText = `${currentClass.toUpperCase()} Won`
        winningMsg.classList.add('show')
    }
    return win
}
function checkDraw() {  
    if([...cellElements]
        .every(cell =>  (cell.classList.contains('x') || cell.classList.contains('circle')))) {

            winningMsg.children[0].innerText = 'Draw match'
            winningMsg.classList.add('show')
        }
}
button.addEventListener('click', () => {
   window.location.reload()
})
