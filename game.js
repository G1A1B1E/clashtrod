// game.js
import { Troop, TROOP_TYPES } from './troop.js';
import { Tower } from './tower.js';
import { AIController } from './ai.js';
import { UIManager } from './ui.js';
import { Utils } from './utils.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const arena = { width:canvas.width, height:canvas.height, riverY:canvas.height/2, bridgeWidth:80 };
let game = { troops:[], towers:[], elixir:5, maxElixir:10, elixirTimer:0, troopInHand:null, ai:null, ui:null, timer:180, playerCrowns:0, aiCrowns:0, particles:[] };

function initGame(){
    game.towers.push(new Tower(100, arena.height-80, "princess", false));
    game.towers.push(new Tower(arena.width-100, arena.height-80, "princess", false));
    game.towers.push(new Tower(arena.width/2, arena.height-130, "king", true));
    game.towers.push(new Tower(100, 80, "princess", false, "ai"));
    game.towers.push(new Tower(arena.width-100, 80, "princess", false, "ai"));
    game.towers.push(new Tower(arena.width/2, 130, "king", true, "ai"));
    game.ai = new AIController(game, TROOP_TYPES);
    game.ui = new UIManager(game);
}
initGame();

canvas.addEventListener("click", e=>{
    if(!game.troopInHand) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if(y>arena.riverY && game.elixir >= game.troopInHand.cost){
        const troop = new Troop(x,y,game.troopInHand,"player");
        game.troops.push(troop);
        game.elixir -= game.troopInHand.cost;
        game.troopInHand = null;
    }
});

function updateElixir(){
    game.elixirTimer++;
    if(game.elixirTimer>=120){ if(game.elixir<game.maxElixir) game.elixir++; game.elixirTimer=0; }
    game.ui.updateElixir();
}

function gameLoop(){
    ctx.clearRect(0,0,arena.width,arena.height);
    ctx.fillStyle="#4ea1f1";
    ctx.fillRect(0,arena.riverY-30,arena.width,60);
    ctx.fillStyle="#a0522d";
    ctx.fillRect(arena.width/4-arena.bridgeWidth/2,arena.riverY-30,arena.bridgeWidth,60);
    ctx.fillRect(3*arena.width/4-arena.bridgeWidth/2,arena.riverY-30,arena.bridgeWidth,60);

    game.towers.forEach(t=>{ t.update(game.troops); t.draw(ctx); });
    for(let i=game.troops.length-1;i>=0;i--){ const t=game.troops[i]; t.update(game.troops,game.towers,game.particles); t.draw(ctx); if(t.hp<=0) game.troops.splice(i,1);}
    for(let i=game.particles.length-1;i>=0;i--){ const p=game.particles[i]; p.update(); p.draw(ctx); if(p.life<=0) game.particles.splice(i,1); }
    updateElixir(); game.ai.update();
    requestAnimationFrame(gameLoop);
}
gameLoop();
