const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const COLS = 10, ROWS = 20, BLOCK = 30;
ctx.scale(BLOCK, BLOCK);

const PIECES = [
 [[1,1,1,1]],
 [[1,1],[1,1]],
 [[0,1,0],[1,1,1]],
 [[1,0,0],[1,1,1]],
 [[0,0,1],[1,1,1]],
 [[1,1,0],[0,1,1]],
 [[0,1,1],[1,1,0]]
];

function randomPiece(){
  return PIECES[Math.floor(Math.random()*PIECES.length)];
}

let board = Array.from({length:ROWS},()=>Array(COLS).fill(0));

let player={
  pos:{x:3,y:0},
  matrix: randomPiece()
};

function drawMatrix(matrix, offset){
 matrix.forEach((row,y)=>{
  row.forEach((value,x)=>{
    if(value){
      ctx.fillStyle="cyan";
      ctx.fillRect(x+offset.x,y+offset.y,1,1);
    }
  });
 });
}

function draw(){
 ctx.fillStyle="#000";
 ctx.fillRect(0,0,COLS,ROWS);
 drawMatrix(board,{x:0,y:0});
 drawMatrix(player.matrix,player.pos);
}

function collide(board, player){
 for(let y=0;y<player.matrix.length;y++){
  for(let x=0;x<player.matrix[y].length;x++){
    if(player.matrix[y][x] &&
      (board[y+player.pos.y] &&
       board[y+player.pos.y][x+player.pos.x]) !== 0){
        return true;
    }
  }
 }
 return false;
}

function merge(board, player){
 player.matrix.forEach((row,y)=>{
  row.forEach((value,x)=>{
    if(value){
      board[y+player.pos.y][x+player.pos.x]=1;
    }
  });
 });
}

function rotate(matrix){
 return matrix[0].map((_,i)=>matrix.map(r=>r[i]).reverse());
}

function playerReset(){
 player.matrix=randomPiece();
 player.pos.y=0;
 player.pos.x=3;
 if(collide(board, player)){
   board.forEach(r=>r.fill(0));
 }
}

function playerDrop(){
 player.pos.y++;
 if(collide(board,player)){
  player.pos.y--;
  merge(board,player);
  playerReset();
 }
}

document.addEventListener("keydown",e=>{
 if(e.key==="ArrowLeft"){player.pos.x--}
 if(e.key==="ArrowRight"){player.pos.x++}
 if(e.key==="ArrowDown"){playerDrop()}
 if(e.key==="ArrowUp"){
   player.matrix=rotate(player.matrix);
 }
});

function update(){
 playerDrop();
 draw();
}

setInterval(update,500);
