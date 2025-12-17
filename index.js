//      CALCULADORA DE PARTIDAS RANKEADAS
let nomeDoHeroi = "Scarlet"
let resultado = calularPartidas(78,14)

function calularPartidas(vitorias, derrotas) {
    let calcular = vitorias - derrotas
    return calcular
}

let patente = ""

if (resultado <= 10 ) {
    patente = "Ferro"
} else if ((resultado >= 11) && (resultado <= 20)) {
    patente = "Bronze"
} else if ((resultado >= 21) && (resultado <= 50)) {
    patente = "Prata"
} else if ((resultado >= 51) && (resultado <= 80)) {
    patente = "Ouro"
} else if ((resultado >= 81) && (resultado <= 90)) {
    patente = "Diamante"
} else if ((resultado >= 91) && (resultado <= 100)) {
    patente = "Lendário"
} else {
    patente = "Imortal"
}

//  Saída
console.log(`O Herói ${nomeDoHeroi} tem saldo de ${resultado} partidas e está no nível ${patente}!`)