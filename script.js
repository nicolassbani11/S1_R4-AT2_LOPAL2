let numero = Number(prompt("Digite um número:"));
if (isNaN(numero)) {
    alert("Por favor, digite um número válido.");
} else {
    let mensagem  = `tabuada do ${numero}:  `;
    for (let i = 1; i <= 10; i++) {
        mensagem += `${numero} x ${i} = ${numero * i}  `;
    }
    alert(mensagem);
}