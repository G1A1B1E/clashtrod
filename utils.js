// utils.js
export class Utils{
    static distance(x1,y1,x2,y2){ return Math.hypot(x2-x1,y2-y1); }
    static spawnParticle(particles,x,y,text){ particles.push({x,y,text,life:30}); }
}
