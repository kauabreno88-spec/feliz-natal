# Festa de Natal

Jogo para a família: a tela grande mostra um QR Code, cada pessoa entra pelo celular, cria seu personagem e joga os mini jogos.

## Como jogar

1. Abra https://kauabreno88-spec.github.io/feliz-natal/ no computador ligado à TV.
2. Cada pessoa aponta a câmera do celular para o QR Code.
3. Todos criam o personagem e aparecem na sala. Escolha um jogo em **Mini jogos**.

Deixe a página da TV aberta durante a festa: é ela que guarda os pontos, salvos naquele navegador.

## Como publicar

Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.

## Personalizar

As perguntas, frases e desafios ficam no começo de `jogos.js`.

A conexão entre celular e TV usa [PeerJS](https://peerjs.com) e precisa de internet.
