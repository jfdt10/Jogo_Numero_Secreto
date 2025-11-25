# 🎮 Jogo do Número Secreto

Um jogo interativo em JavaScript onde o objetivo é adivinhar um número secreto. A aplicação oferece feedback em tempo real, sintetização de voz e uma interface amigável e responsiva.

## 📋 Descrição

O **Jogo do Número Secreto** é um projeto educacional orientado pela Alura desenvolvido em JavaScript vanilla que demonstra conceitos fundamentais de lógica de programação, manipulação do DOM e Web Speech API. O jogador recebe dicas se o número secreto é maior ou menor que seu chute, e a quantidade de tentativas é registrada ao final.

### ✨ Características Principais

- 🎯 **Geração aleatória de números** com evitação de repetições
- 🔊 **Sintetização de voz** para feedback das mensagens
- ⌨️ **Validação robusta de entrada** (campos vazios, não-números, fora do intervalo)
- 🎨 **Interface amigável** com gradiente azul e design responsivo
- 🔄 **Sistema de reinício** para múltiplas rodadas
- 📊 **Contador de tentativas** com pluralização correta

## 🛠️ Tecnologias Utilizadas

- **HTML5** – Estrutura semântica
- **CSS3** – Estilos com gradientes e flexbox
- **JavaScript** – Lógica do jogo
- **Web Speech API** – Síntese de voz
- **Google Fonts** – Tipografia (Chakra Petch, Inter)

## 📦 Pré-requisitos

- Navegador moderno com suporte a Web Speech API (Chrome, Edge, Firefox)
- Sem dependências externas (exceto fonts do Google)

## 🚀 Como Usar

1. **Abra o arquivo `index.html` no navegador** (duplo clique ou arraste para o navegador)

2. **Jogue:**
   - Digite um número entre 1 e 10
   - Clique em "Chutar"
   - Receba feedback (voz + texto) se é maior ou menor
   - Ao acertar, clique em "Novo jogo" para reiniciar

## 📁 Estrutura do Projeto

```
logica-js-projeto-melhorado/
├── index.html          # Estrutura HTML e interface
├── style.css           # Estilos CSS
├── app.js              # Lógica do jogo
├── img/                # Recursos visuais
└── README.md           # Documentação (este arquivo)
```

## 🎮 Como Funciona

### Geração de Números Aleatórios
- Números são gerados aleatoriamente entre 1 e 10
- Evita repetição de números já sorteados
- Reseta a lista quando todos os 10 números foram utilizados

### Validação de Entrada
- ✅ Rejeita campos vazios
- ✅ Rejeita valores não-numéricos
- ✅ Rejeita números fora do intervalo (1-10)

### Síntese de Voz
- Detecta disponibilidade da Web Speech API
- Utiliza vozes em português (pt-BR)
- Ajusta velocidade para melhor inteligibilidade


### Feedback do Jogo
- Mensagens dinâmicas indicando "maior" ou "menor"
- Pluralização correta: "1 tentativa" vs "5 tentativas"
- Habilitação do botão "Novo jogo" apenas ao acertar

## 💡 Exemplo de Jogabilidade

```
Jogador: 5
Sistema: "O número secreto é maior que 5"

Jogador: 8
Sistema: "O número secreto é menor que 8"

Jogador: 7
Sistema: "Acertou! Você descobriu o número secreto com 3 tentativas!"
```

## 🔧 Personalizações

### Alterar o intervalo de números
Edite `app.js`:
```javascript
let NumeroMaximo = 10; // altere para o valor desejado
```

### Ajustar velocidade/tom da voz
Edite em `app.js` na função `exibirTextoNaTela()`:
```javascript
utterance.rate = 1.2;    // velocidade (0.5 a 2)
```

## 🐛 Solução de Problemas

**A voz não funciona?**
- Verifique se o navegador suporta Web Speech API
- Certifique-se que o microfone/alto-falante está habilitado no sistema
- Teste em outro navegador (Chrome recomendado)

**Os números se repetem?**
- Limpe o cache do navegador (Ctrl+Shift+Del)
- Recarregue a página (F5)

**Campo de entrada não funciona?**
- Verifique o console do navegador (F12) para erros
- Certifique-se que o arquivo HTML contém um `<input>` com id correto

## 📚 Conceitos de Aprendizado

Este projeto demonstra:
- Funções e escopo de variáveis em JavaScript
- Estruturas condicionais (if/else) e loops (while)
- Manipulação do DOM (querySelector, innerHTML)
- Tratamento de eventos (onclick)
- Web APIs modernas (Speech Synthesis API)
- Algoritmos simples (geração aleatória sem repetição)
- Validação de entrada de usuário


## 📄 Licença

Este projeto está sob a licença **MIT**. Você é livre para usar, modificar e distribuir este código.

## 👤 Autor

Desenvolvido como projeto educacional de **Lógica em JavaScript** orientado pela Alura.
