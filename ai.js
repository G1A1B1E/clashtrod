// ai.js
import { Troop } from './troop.js';
export class AIController{
    constructor(game,troopTypes){ this.game=game; this.troopTypes=troopTypes; this.elixir=5; this.maxElixir=10; this.elixirTimer=0; this.spawnTimer=0; }
    update(){
        this.elixirTimer++; if(this.elixirTimer>=120){ if(this.elixir<this.maxElixir) this.elixir++; this.elixirTimer=0; }
        this.spawnTimer++; if(this.spawnTimer>=60){ this.spawnTimer=0;
            let affordable=this.troopTypes.filter(t=>t.cost<=this.elixir);
            if(affordable.length>0){
                let choice=affordable[Math.floor(Math.random()*affordable.length)];
                let x=Math.random()*(this.game.towers[1].x-this.game.towers[0].x)+this.game.towers[0].x;
                let y=150; this.game.troops.push(new Troop(x,y,choice,"ai")); this.elixir-=choice.cost;
            }
        }
    }
}
