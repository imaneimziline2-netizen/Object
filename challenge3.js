const prompt = require("prompt-sync")();
// 1
// let entreprise = {
//     adresse:{
// rue: "mohamed 5",
// ville :"beni mellal",
// codepostal: "1234",
// }
// }
// console.log(entreprise.adresse.ville);
                                                            


// 2
// let produits =[
//     {nom : "oreio", prix : 2, quontitée : 10},
//     {nom : "danap", prix : 12, quontitée : 10},
//     {nom : "momo", prix : 20, quontitée : 10},
// ]

//     let total=0

//     for(let i=0;i<produits.length;i++){
//        total+= produits[i].prix*produits[i].quontitée
     
//        console.log( `totale de object  et ${total}`)
//     }

    // 3
//    class ANIMALE{
//    constructor(nam,typ){
//     this.nam = nam;
//     this.typ = typ;
//    }
//    parler(){
//     console.log(`hi I'm a ${this.typ} and my nam is ${this.nam}`);
    
//    }
// }    

// const animale = new ANIMALE ('roki','dog');
// console.log(ANIMALE.name);
// animale.parler()
    //    4
// let Employes =[
//     {employes: '1',salaire : 2500},
//     {employes:'2',salaire: 3500},
//     {employes:'3',salaire : 3000},
//     {employes:'4',salaire : 4000},
// ]

// for(let i=0 ; i < Employes.length ; i++){
//     if(Employes[i].salaire >3000){
//        console.log(Employes[i].employes ) 
//     }

// }


// 5
function cloner(obj){
    return {...obj}
}

const original = {nam: "imane", foolnam: "imane imziline"};
const copie = cloner(original);
console.log( 'originale :', original);
console.log( 'originale :', copie);

















