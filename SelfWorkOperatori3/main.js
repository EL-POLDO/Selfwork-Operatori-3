/* Crea due variabili i cui valori verranno scelti dall’utente. Crea un programma che esegua i seguenti calcoli su quei due numeri:
somma
sottrazione
moltiplicazione
divisione
potenza

In seguito in console stampa la frase “Con i numeri da te scelti, i risultati delle varie operazioni sono: somma (tot), sottrazione(tot) ecc ecc“. */

let numero1 = Number(prompt('Scrivi il primo numero'));
let numero2 = Number(prompt('Scrivi il secondo  numero'));

let somma = numero1 + numero2;
let sottrazione = numero1 - numero2;
let moltiplicazione = numero1 * numero2;
let divisione = numero1 / numero2;
let potenza = numero1 ** numero2;

console.log('Con i numeri da te scelti, i risultati delle varie operazioni sono somma ' + somma + ' sottrazione ' + sottrazione + ' moltiplicazione ' + moltiplicazione + ' divisione ' + divisione + ' potenza ' + potenza);




