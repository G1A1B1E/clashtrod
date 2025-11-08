// ui.js
export class UIManager{
    constructor(game){
        this.game=game; this.cardsContainer=document.getElementById("cards-container");
        this.elixirFill=document.getElementById("elixir-fill");
        this.initCards();
    }
    initCards(){
        this.cardsContainer.innerHTML=""; this.game.troopsInDeck=this.game.troopsInDeck||[];
        this.game.troopsInDeck=this.game.troopsInDeck.concat(this.game.ai?this.game.ai.troopTypes:[]);
        this.game.troopsInDeck.forEach(type=>{
            const card=document.createElement("div");
            card.className="card";
            card.innerHTML=`<img src="https://via.placeholder.com/60?text=${type.name[0]}"><div>${type.name}</div>`;
            card.onclick=()=>{this.game.troopInHand=type;};
            this.cardsContainer.appendChild(card);
        });
    }
    updateElixir(){ this.elixirFill.style.width=`${(this.game.elixir/this.game.maxElixir)*100}%`; }
}
