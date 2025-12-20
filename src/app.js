import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  let pronoun = ['the', 'our'];
  let adj = ['great', 'big'];
  let noun = ['jogger', 'racoon'];
  console.log("Hello Rigo from the console!");
  console.log(GeneradorDeDominio(pronoun, adj, noun));
};



function GeneradorDeDominio(pronoun, adj, noun) {
  let dominio = [];
  for (let p of pronoun) {
    for (let a of adj) {
      for (let n of noun) {
        dominio.push(`${p}${a}${n}.com`);
      }
    }
  }
  return dominio;
}


document.querySelector('#GenereradorD').innerHTML = GeneradorDeDominio(pronoun, adj, noun).join('<br>');

