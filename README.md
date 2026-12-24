# Festa de Natal

Jogo para a família: um computador mostra o QR Code, cada pessoa entra pelo celular, cria seu personagem e joga os mini jogos no próprio celular.

## Como jogar

1. Abra https://kauabreno88-spec.github.io/feliz-natal/ no computador. Não precisa de TV.
2. Cada pessoa aponta a câmera do celular para o QR Code ou abre o link enviado por **Copiar link** ou **WhatsApp**. Cabem até 20 pessoas.
3. Todos criam o personagem e aparecem na sala. Escolha um jogo em **Mini jogos**, no computador, e todo mundo joga olhando só para o celular.

Deixe a página do computador aberta durante a festa: é ela que guarda os pontos, salvos naquele navegador.

## Como publicar

Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.

## Personagens 3D

`avatar3d.js` monta os personagens em 3D com [Three.js](https://threejs.org) (licença MIT), incluído em `three.min.js`. Em aparelhos sem suporte a 3D, aparecem os desenhos 2D de `avatar.js`.

## Personalizar

As perguntas, frases e desafios ficam no começo de `jogos.js`.

A conexão entre celular e computador usa [PeerJS](https://peerjs.com) e precisa de internet. Quando a rede bloqueia a conexão direta (comum no 4G), o celular passa sozinho para o caminho reserva de `rele.js`, que usa servidores MQTT públicos com as mensagens cifradas ([MQTT.js](https://github.com/mqttjs/MQTT.js), licença MIT).
