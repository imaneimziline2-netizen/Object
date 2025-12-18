const prompt = require("prompt-sync")();
// 1
const voiture = {
marque : "dacia",
modele : "3arandas" ,
annee : 2025
}
// console.log(voiture.marque);
// console.log(voiture.modele);
// console.log(voiture.annee);
// 2
// console.log(voiture.marque);
// console.log(voiture.annee);
// 3
// voiture.annee=2026
// console.log(voiture);
// 4
// voiture.couleur = 'vert'
// console.log(voiture);
// 5
delete voiture.modele;
console.log(voiture);



