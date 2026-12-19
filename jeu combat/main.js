class Personnage{
  constructor(name,health,attack,acc,speed){
    this.name = name
    this.health = health
    this.attack = attack
    this.acc = acc
    this.speed = speed
  }

  attackhits(){
    let randomNumber = Math.random()
    return randomNumber > this.acc/100
  }

  gethit(damage){
    this.health -= damage
  }
}

let Jhon =new Personnage("Jhon",150,13,75.7)
let Morice =new Personnage("Morice",170,11,70,.7)
let Pablo = new Personnage("Pablo",320,5,60,.4)
let Killian = new Personnage("Killian",210,8,65,.6)

let listePersonnages = [Jhon,Morice,Pablo,Killian]
let joueur1 = prompt("Choisis un comatant : Jhon, Morice,Pablo,Killian")
let joueur2 = prompt("Choisis un comatant : Jhon, Morice,Pablo,Killian")

listePersonnages.forEach(element => {
  if(joueur1 == element.name){
    joueur1 = element
  }
  else if(joueur2 == element.name){
    joueur2 = element
  }
  else{
    cosole.log("aucun combatant n'a ce nom")
  }
});

while(joueur1.health > 0 && joueur2.health > 0){
  if(Math.random())
  if(joueur1.attackhits()){
    joueur2.gethit(joueur1.attack)
    if(joueur2.health <=0 ){
      break
    }
  }
  if(joueur2.attackhits()){
    joueur1.gethit(joueur2.attack)
    if(joueur1.health <=0 ){
      break 
    }
  }

}


if(joueur1.health<=0){
  console.log("victoire de", joueur2.name,", il avait ", joueur2.health, " PV restant")
}
else{
  console.log("victoire de",joueur1.name, ", il avait ", joueur1.health, "PV restant")
}