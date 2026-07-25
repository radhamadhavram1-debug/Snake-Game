const board = document.querySelector('.board');
const blockHeight = 30; 
const blockWidth  = 30;

// console.log(board.clientWidth); 
const cols = Math.floor(board.clientWidth / blockWidth); 
const rows = Math.floor(board.clientWidth / blockHeight); 

for(let i=0; i< rows*cols; i++){
    const block = document.createElement('div');
    block.classList.add('block');
    board.appendChild(block); 
}