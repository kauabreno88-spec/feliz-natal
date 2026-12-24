# Festa de Natal

Jogo para a família: um computador mostra o QR Code, cada pessoa entra pelo celular, cria seu personagem e joga os mini jogos no próprio celular.

## Como jogar

1. Abra https://kauabreno88-spec.github.io/feliz-natal/ no computador. Não precisa de TV.
2. Cada pessoa aponta a câmera do celular para o QR Code.
3. Todos criam o personagem e aparecem na sala. Escolha um jogo em **Mini jogos**, no computador, e todo mundo joga olhando só para o celular.

Deixe a página do computador aberta durante a festa: é ela que guarda os pontos, salvos naquele navegador.

## Como publicar

Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.

## Personalizar

As perguntas, frases e desafios ficam no começo de `jogos.js`.

A conexão entre celular e computador usa [PeerJS](https://peerjs.com) e precisa de internet.
