# AYLA OPS — migração da Central de Inteligência

Repositório independente do [AYLA original](https://github.com/wcsbrintel/Ayla).
A migração automatizada copia o jogo inteiro (seis missões, personagens, modelos GLB,
áudios, minijogo PEC MAN, observatório, dados e escritório de Winston) sem modificar
o repositório de origem.

## Modelo de delegacia a integrar
- **Police Station Headquarters** — Zeps3D.
- Fonte: https://sketchfab.com/3d-models/police-station-headquarters-46b7dedbe5ba4fdf9f0f5d7735232b92
- Licença indicada pelo autor: Creative Commons Attribution (CC BY). Preservar o crédito e o link.
- Obter o GLB no Sketchfab usando a opção oficial de download com login e colocá-lo em
  `assets/environments/police-station-headquarters.glb`. Nunca usar iframe como substituto de cena jogável.
- Se o download vier com texturas externas, converter e empacotar em um GLB autocontido.

## Status técnico — importante
O módulo `ops/police-station-ops.js` está instalado e identifica/valida a
presença do GLB, **mas ainda não ativa o novo cenário automaticamente**.
O mapa de piso, escala, obstáculos, interações com os terminais e a passagem
para o escritório de Winston dependem de inspeção geométrica do arquivo original.

Enquanto não houver essa validação, o jogo preserva integralmente a central
original para evitar perda de movimentação de Ayla, Winston, Clara, Theo e Surubim.

## Validações obrigatórias antes de ativar a nova sala
1. Dimensões, orientação, materiais e textura do GLB em Babylon.js.
2. Geometria transitável e colisões — inclusive com Surubim.
3. Câmera de terceira pessoa sem atravessar paredes/teto.
4. Posições dos seis terminais/objetos de missão, globo, telão e fliperama.
5. Diálogos e circulação de Winston, Clara e Theo.
6. Porta `C. Winston — Diretor` e transição ao escritório (hoje Sketchfab incorporado).
7. Testes de desempenho em desktop e celular.

## Sincronização
O workflow `.github/workflows/migrate-ayla-ops.yml` clona a versão
de origem, preserva os arquivos especiais `ops/` e este documento,
aplica a integração e executa checagens de sintaxe. Acompanhe a aba Actions.

**Não considere a migração de cenário concluída até os testes acima passarem.**
