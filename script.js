const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn =  document.getElementById('restartButton');
const difficultyBtn = document.getElementById('difficultyButton');
const labelHard = document.getElementById('labelHard');
const labelEasy = document.getElementById('labelEasy');
const playerScore = document.getElementById('scorePlayer');
const drawScore = document.getElementById('scoreDraw');
const computerScore = document.getElementById('scoreAI');

const PLAYER = {
    HUMAN : "X", 
    COMPUTER : "O"
};
const  resultDraw = {DRAW : "DRAW"};
const difficulty = {
    EASY : "easy",
    HARD : "hard"
};

const winCondition = [
    [0,1,2], 
    [3,4,5], 
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

let board = ["","","","","","","","",""];
let isGameActive = true;
let isPlayerTurn = true;
let currentDifficulty = difficulty.HARD;
let score = {player: 0, draw:0, computer:0};

cells.forEach(cells =>cells.addEventListener('click',handleCellClick));

if(restartBtn){
    restartBtn.addEventListener('click', restartGame);
}
if(difficultyBtn){
    difficultyBtn.addEventListener('click', toggleDifficulty);
}

function restartGame(){
    board = ["","","","","","","","",""];
    isGameActive = true;
    isPlayerTurn=true;
    statusText.textContent = "YOUR TURN";

    cells.forEach(cell => {
        cell.innerHTML = "";
        cell.disabled = false;
        cell.classList.remove('x', 'o', 'win');
    });
}

function toggleDifficulty(){
    if(currentDifficulty === difficulty.HARD){
        currentDifficulty = difficulty.EASY;
        difficultyBtn.classList.remove('hard');
        difficultyBtn.classList.add('easy');
        if(labelHard){
            labelHard.classList.remove('active');
        }
        if(labelEasy){
            labelEasy.classList.add('active');
        }
        restartGame();
        statusText.textContent= "EASY MODE !!";
    }
    else{
        currentDifficulty = difficulty.HARD;
        difficultyBtn.classList.remove('easy');
        difficultyBtn.classList.add('hard');
        if(labelHard){
            labelHard.classList.add('active');
        }
        if(labelEasy){
            labelEasy.classList.remove('active');
        }
        restartGame();
        statusText.textContent="HARD MODE !!";
    }
}

function handleCellClick(event){
    const cell = event.currentTarget;
    const index = Number(cell.getAttribute('data-index'));
    if(board[index] !== "" || !isGameActive || !isPlayerTurn) {
        return;
    }

    makeMove(index, PLAYER.HUMAN);

    if(isGameActive){
        isPlayerTurn = false;
        let dots =1;
        statusText.textContent="PC THINKING....";
        const thinkingInterval = setInterval(() => {
            dots = (dots % 3) +1;
            statusText.textContent="PC THINKING" + "..".repeat(dots);
        }, 100);

        setTimeout(() => {
            clearInterval(thinkingInterval);
            compMove();
        }, 600);
    }
}

function makeMove(index, player){
    board[index] = player;
    const cell = cells[index];
    cell.innerHTML = `<span>${player}</span>`;
    cell.classList.add(player.toLowerCase());
    cell.disabled = true;
    checkGameResult();
}

function checkGameResult(){
    const result= evaluateBoard(board);
    if(result){
        isGameActive = false;

        if(result.winner === PLAYER.HUMAN){
            statusText.textContent = "YOU WIN !!!";
            score.player++;
            HighlightWinningCells(result.line);
        }
        else if(result.winner === PLAYER.COMPUTER){
            statusText.textContent = "WKWKWKWKWKWK LOOSER";
            score.computer++;
            HighlightWinningCells(result.line);
            
        }
        else if(result.winner === resultDraw.DRAW){
            statusText = "LET'S DO IT AGAIN"
            score.draw++;
            HighlightWinningCells(cells);
        }

        updateScoreBoard();
    }
}

function evaluateBoard(currentBoard){
    for(let condition of winCondition){
        const [a, b, c] = condition;
        if(currentBoard[a] !== "" && currentBoard[a] === currentBoard[b] && currentBoard[b] === currentBoard[c]){
            return{winner: currentBoard[a], line:condition};
        
        }
    }

    if (!currentBoard.includes("")){
        return{
            winner: resultDraw.DRAW, line: []
        }
    }

    return null;
}

function compMove(){
    if(!isGameActive) return;
    let chooseIndex;
    if(currentDifficulty === difficulty.HARD){
        chooseIndex = getHardMove(board, 0, true);
    }
    else if(currentDifficulty === difficulty.EASY){
        chooseIndex = getEasyMove();
    }

    makeMove(chooseIndex, PLAYER.COMPUTER);
    if(isGameActive){
        isPlayerTurn = true;
        statusText.textContent = "YOUT TURN....";
    }
}

function getEasyMove(){
    const emptyidx = board.map((val,idx) => (val === "" ? idx:null)).filter(val => val !== null);
    if(Math.random() < 0.5){
        for (let condition of winCondition){
            const [a,b,c] = condition;
            const isiLine= [board[a],board[b], board[c]];
            const poinManusia = isiLine.filter(v => v ===PLAYER.HUMAN).length;
            const poinkosong = isiLine.filter(v=>v === "").length;
        
            if(poinManusia === 2 && poinkosong ===1){
                return condition.find(idx => board[idx] ==="");
            }
        }
    }
    return emptyidx[Math.floor(Math.random()*emptyidx.length)];
}

function getHardMove(currentBoard, depth, maximazing){
    const result = evaluateBoard(currentBoard);
    if(result !== null){
        if(result.winner === PLAYER.COMPUTER){
            return 10-depth;
        }
        if(result.winner === PLAYER.HUMAN){
            return depth-10;
        }
        return 0;
    }

    if(maximazing){
        let bestScore = -Infinity;
        let bestMove = null;

        for (let i =0; i<currentBoard.length; i++){
            if(currentBoard[i] ===""){
                currentBoard[i] = PLAYER.COMPUTER;
                let score = getHardMove(currentBoard, depth+1, false);
                currentBoard[i] = "";

                if(score > bestScore){
                    bestScore = score;
                    bestMove = i;
                }
            }
        }
        if(depth === 0){
            return bestMove;
        }
        else {
            return bestScore;
        }
    }
    else{
        let bestScore = Infinity;

        for(let i =0; i<currentBoard.length; i++){
            if(currentBoard[i] === ""){
                currentBoard[i] = PLAYER.HUMAN;
                let score = getHardMove(currentBoard, depth+1, true);
                currentBoard[i] ="";

                if(score < bestScore ){
                    bestScore = score;
                }
            }
        }
        return bestScore;
    }
    
}
function HighlightWinningCells(line){
    line.forEach(index => cells[index].classList.add('win'));
}

function updateScoreBoard(){
    playerScore.textContent = String(score.player).padStart(2, '0');
    drawScore.textContent = String(score.draw).padStart(2, '0');
    computerScore.textContent = String(score.computer).padStart(2,'0');
}
