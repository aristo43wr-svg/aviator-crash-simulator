# Aviator crash simulator (demo educacional)

Simulador da curva de multiplicador do Aviator, feito para quem quer entender a
mecânica de crash (aposta → multiplicador → saque) antes de arriscar dinheiro.

- **Créditos fictícios** — saldo de treino, sem valor monetário e sem saque;
- **Sem rede** — todo o cálculo roda no cliente, nada é enviado para servidor;
- **Sem previsão** — o multiplicador é aleatório, como no jogo real;
- **Acessível** — `prefers-reduced-motion` respeitado, `aria-live` no estado.

Não é o cliente oficial de nenhum provedor.

## Como usar

Abra `index.html` em qualquer navegador moderno. Nenhuma dependência, nenhum
build, nenhuma conta.

- Escolha o valor da aposta (10 / 25 / 50 créditos fictícios);
- «Apostar e decolar» → acompanhe a subida da curva;
- «Sacar» → feche a rodada no multiplicador atual antes do crash;
- Se o avião cair antes do saque, a aposta é perdida (na simulação).

## Arquivos

| Arquivo    | O que é                                            |
|------------|----------------------------------------------------|
| `index.html` | página de demonstração autocontida                |
| `sim.js`    | toda a lógica do simulador (cliente, sem rede)    |
| `sim.css`   | estilo do bloco do simulador                       |

## Exemplo em produção

O mesmo simulador roda em produção no guia educativo
[Aviator demo — Radar do Avião](https://guiaaviator.top/aviator/demo/?utm_source=github&utm_medium=readme)
no guia [Radar do Avião](https://guiaaviator.top/?utm_source=github&utm_medium=readme),
onde está acompanhado de regras, diferenças entre demo e jogo real e sinais de
alerta de sites que usam «demo grátis» como isca.

## Guias relacionados (PT-BR)

- [Fortune Tiger: como o tigrinho funciona](https://guiadotigrinho.top/?utm_source=github&utm_medium=readme) — mecânica de slots, RTP e mitos sobre horários.
- [Roleta online: regras e apostas](https://mesaderoleta.top/?utm_source=github&utm_medium=readme) — roleta europeia, francesa e ao vivo, com lógica de aposta explicada.
- [Gates of Olympus: guia completo](https://guiadoolimpo.top/?utm_source=github&utm_medium=readme) — símbolos, multiplicadores e como identificar clones.

## Como publicar no GitHub Pages

1. Crie um repositório público chamado `aviator-crash-simulator`;
2. Envie os quatro arquivos (`index.html`, `sim.js`, `sim.css`, `README.md`) para a raiz;
3. Em **Settings → Pages**, selecione `Deploy from a branch` → `main` → `/ (root)`;
4. Aguarde 1–2 minutos: a demo fica em `https://<usuario>.github.io/aviator-crash-simulator/`.

## Licença


MIT — código de uso livre. O texto e a marca "Aviator" pertencem aos seus
respectivos donos; este projeto é um simulador educacional independente.
