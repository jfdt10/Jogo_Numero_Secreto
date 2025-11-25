let listaDeNumerosSorteados = [];
let NumeroMaximo = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 0;

function exibirTextoNaTela(tag,texto) {
     let campo = document.querySelector(tag);
     campo.innerHTML = texto;
     // responsiveVoice.speak(texto, 'Brazilian Portuguese Female',{rate: 1.2});
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } 
     else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function ExibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do Número Secreto');
    let NumeroMaximoTexto = ` Escolha um Número entre  1 e ${NumeroMaximo}`;
    exibirTextoNaTela('p', NumeroMaximoTexto);
}

ExibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute === null || chute.trim() === '' || isNaN(chute)) {
        alert(`Entrada Inválida! Por favor, insira um número válido entre 1 e ${NumeroMaximo}.`);
        return;
    }
    chute = Number(chute);

    if (chute < 1 || chute > NumeroMaximo) {
        alert(`Número fora do intervalo! Por favor, insira um número entre 1 e ${NumeroMaximo}.`);
        return;
    }

    tentativas++;
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou o número secreto em ${tentativas} ${palavraTentativas}.`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else{
        if(chute > numeroSecreto){
            exibirTextoNaTela('p', "O número secreto é menor.");
        }
        else{
            exibirTextoNaTela('p', "O número secreto é maior.");
        }
      limparCampo();
    }
}

function gerarNumeroAleatorio() {
   let NumeroEscolhido = parseInt(Math.random() * NumeroMaximo + 1);

    if (listaDeNumerosSorteados.length == NumeroMaximo) {
        listaDeNumerosSorteados = []; 
    }

    if(listaDeNumerosSorteados.includes(NumeroEscolhido)) {
        return gerarNumeroAleatorio();
    }
    else{
        listaDeNumerosSorteados.push(NumeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return NumeroEscolhido;   
    } 
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = "";
}

function reiniciar_Jogo() { 
    numeroSecreto = gerarNumeroAleatorio();
    console.log(numeroSecreto);
    limparCampo();
    tentativas = 0;
    ExibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}