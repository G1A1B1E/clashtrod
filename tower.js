// tower.js
export class Tower{
    constructor(x,y,type,isKing=false,owner="player"){
        this.x=x; this.y=y; this.type=type; this.hp=type==="king"?2000:1000; this.maxHp=this.hp; this.isKing=isKing; this.owner=owner;
        this.attackTimer=0; this.range=120; this.attackSpeed=60; this.damage=50;
    }
    draw(ctx){
        ctx.fillStyle=this.type==="king"?"#FFD700":"#888";
        ctx.fillRect(this.x-20,this.y-40,40,40);
        ctx.fillStyle=this.isKing?"#FF0000":"#00F";
        ctx.fillRect(this.x-5,this.y-50,10,10);
        ctx.fillStyle="red"; ctx.fillRect(this.x-25,this.y-55,50*(this.hp/this.maxHp),5);
    }
    update(troops){
        if(this.attackTimer>0){ this.attackTimer--; }
        else{
            let enemies=troops.filter(t=>t.owner!==this.owner);
            if(enemies.length>0){
                let nearest=enemies.reduce((prev,curr)=>Math.hypot(prev.x-this.x,prev.y-this.y)<Math.hypot(curr.x-this.x,curr.y-this.y)?prev:curr);
                if(Math.hypot(nearest.x-this.x,nearest.y-this.y)<=this.range) { nearest.hp-=this.damage; this.attackTimer=this.attackSpeed; }
            }
        }
    }
}
