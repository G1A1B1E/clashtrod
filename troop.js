// troop.js
export class Troop{
    constructor(x,y,type,owner){
        this.x=x; this.y=y; this.type=type.name; this.hp=type.hp; this.maxHp=type.hp; this.damage=type.damage; this.attackSpeed=type.attackSpeed;
        this.speed=type.speed; this.range=type.range; this.targetType=type.target; this.owner=owner; this.attackCooldown=0; this.size=20;
    }
    draw(ctx){
        ctx.fillStyle=this.owner==="player"?"#0F0":"#F00";
        ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fill();
        ctx.fillStyle="red"; ctx.fillRect(this.x-15,this.y-25,30*(this.hp/this.maxHp),4);
    }
    update(troops,towers,particles){
        this.attackCooldown=Math.max(0,this.attackCooldown-1);
        let enemies=troops.concat(towers.filter(t=>t.owner!==this.owner));
        let target=enemies.find(e=>{if(this.targetType==="tower"&&e instanceof Troop) return false; return Math.hypot(e.x-this.x,e.y-this.y)<=1000;});
        if(target){
            let dx=target.x-this.x, dy=target.y-this.y, dist=Math.hypot(dx,dy);
            if(dist>this.range){ this.x+=dx/dist*this.speed; this.y+=dy/dist*this.speed;}
            else if(this.attackCooldown<=0){ target.hp-=this.damage; this.attackCooldown=this.attackSpeed*60; particles.push({x:target.x, y:target.y-20, text:this.damage, life:30}); }
        }
    }
}
export const TROOP_TYPES=[
    {name:"Knight", hp:600, damage:70, attackSpeed:1.2, speed:2, range:30, cost:3, target:"any"},
    {name:"Archer", hp:250, damage:50, attackSpeed:1.0, speed:2.5, range:120, cost:3, target:"any"},
    {name:"Giant", hp:1200, damage:120, attackSpeed:1.6, speed:1.5, range:30, cost:5, target:"tower"},
    {name:"Mini P.E.K.K.A", hp:700, damage:250, attackSpeed:1.5, speed:3, range:30, cost:4, target:"any"}
];
