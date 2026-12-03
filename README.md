# Altopadrão Imobiliária — Site institucional

Site one-page da **Altopadrão Imobiliária** (imóveis de luxo, Teresina–PI, CRECI 0481), em HTML, CSS e JavaScript puros, sem build e sem dependências.

O layout segue um modelo de referência de site de lançamento imobiliário: hero em tela cheia com fotos que trocam, tipografia serifada com itálico, pílula de navegação com desfoque, verde-oliva como cor de destaque e palavra gigante no rodapé.

## Como rodar

Abra o `index.html` no navegador, ou sirva a pasta:

```bash
python -m http.server 8766
# http://localhost:8766/
```

## Estrutura

```
index.html   Marcação de todas as seções (a galeria já está escrita no HTML)
style.css    Estilos, cores (variáveis em :root) e responsivo
script.js    Hero com troca de fotos, nav, menu mobile, filtros e lightbox
img/         40 fotos de imóveis (casas, apartamentos, interiores, lazer)
```

## Seções

| Seção | Descrição |
|-------|-----------|
| Hero | Entrada animada (zoom e título palavra por palavra); ao rolar, encolhe com cantos arredondados enquanto a página clara sobe por cima. Foto em tela cheia; os botões (Lazer, Casas, Apartamentos, Interiores) trocam a foto e a legenda; também troca sozinha a cada 6 s |
| Quem somos | Frase que aparece palavra por palavra ao rolar e números reais do perfil (CRECI, seguidores, cidade) |
| Curadoria | Foto grande com cartão sobreposto e link para o portfólio |
| Estilo de vida | Dois cartões (interiores e lazer) |
| Portfólio | Mosaico com filtros por categoria e visualização ampliada (lightbox) |
| Contato | Chamada para agendar visita pelo Direct do Instagram e Linktree |
| Rodapé | Links, CRECI e "Altopadrão" gigante |

## Como editar

- **Cores e fontes:** variáveis no topo de `style.css` (`--green`, `--olive`, `--serif`).
- **Fotos do hero:** as 4 imagens dentro de `#heroBg` em `index.html` (cada uma com `data-cap` para a legenda).
- **Portfólio:** cada foto é um `<button class="tile" data-cat="casas|apt|int|lazer">` no `index.html`.
- **Contato:** os botões usam o Direct (`https://ig.me/m/altopadraoimoveisthe`) e o Linktree. Para WhatsApp ou e-mail, troque os `href`.

## Pendências conhecidas

- As fotos vieram do Instagram do cliente (cerca de 1000 px de largura): o hero em tela cheia fica um pouco suave. Substituir pelos originais em alta resolução.
- Foram usadas só fotos limpas, sem preços nem selos de "vendido". Não há valores, metragens ou endereços no site, pois não foram informados.
- O logo é uma aproximação em SVG do monograma do perfil; trocar pelo arquivo oficial.
- Não há formulário: falta um destino (WhatsApp ou e-mail) para receber os contatos.
- Os números da seção "Quem somos" vêm do perfil do Instagram e precisam ser atualizados à mão.
- Confirmar com o cliente a autorização de uso das fotos.

## Acessibilidade

Imagens com `alt`, menu e botões com `aria-label`, fechamento do lightbox e do menu com Esc, e `prefers-reduced-motion` respeitado.
