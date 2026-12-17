# Edição 2027 — como preencher uma região

Cada região tem uma pasta em `src/editions/2027/<slug>/` (`centro-oeste`, `nordeste`, `norte`, `sudeste`, `sul`).
A página `/2027/<slug>/` é montada automaticamente a partir dos JSON e das imagens da pasta. **Não é preciso alterar código** para publicar uma região.

Enquanto um campo estiver vazio, a página mostra "Em breve" ou esconde a seção correspondente.

```
src/editions/2027/<slug>/
├── data/
│   ├── config.json
│   ├── speakers.json
│   ├── schedule.json
│   ├── sponsors.json
│   ├── organizers.json
│   └── volunteers.json
└── assets/
    ├── speakers/      # fotos de palestrantes
    ├── sponsors/      # logos de patrocinadores
    ├── organizers/    # fotos de organizadores
    ├── volunteers/    # fotos de voluntários
    └── hero.jpg       # opcional (imagem do hero)
```

Nos JSON, o campo de imagem (`photo`, `logo`, `heroImage`) recebe apenas o **nome do arquivo** (ex.: `"maria-silva.jpg"`); o loader procura o arquivo na pasta de `assets` correspondente.

## `config.json`

| Campo | Tipo | O que faz |
|---|---|---|
| `regionName` | texto | Nome da região (já preenchido). |
| `subtitle` | texto | Frase abaixo do logo no hero e na descrição SEO. |
| `targetDate` | ISO 8601 (ex.: `"2027-09-25T09:00:00-03:00"`) | Data do evento. Vazio = "Em breve", sem contagem regressiva. Preenchido = contagem regressiva e, depois do dia, estado "Evento realizado". |
| `eventTime` | texto (ex.: `"09h às 19h"`) | Horário exibido no card "Data e Hora". |
| `heroImage` | nome do arquivo em `assets/` | Imagem de fundo do hero. Vazio = fundo da marca. |
| `location.venue` / `location.city` | texto | Local e cidade. Vazio = "Em breve". |
| `registration.status` | texto | Texto do card de inscrições (ex.: "Em breve", "Aberto"). |
| `registration.url` | URL | Link de inscrição. Vazio = sem botão. |
| `socialLinks` | `instagram`, `linkedin`, `twitter`, `youtube` | Redes no rodapé. Já contém as redes oficiais da comunidade. |
| `userGroups` | lista de `{ name, url }` | User Groups da região (rodapé). Vazio = bloco escondido. |
| `studentBuilderGroups` | lista de `{ name, url }` | Student Builder Groups (rodapé). Vazio = bloco escondido. |
| `callForSpeakersUrl` | URL | Link do call for speakers. Vazio = seção escondida. |
| `callForSponsorsUrl` | URL | Link do call for sponsors. Vazio = seção escondida. |
| `regionDateLimit` | texto (ex.: `"31/08/2027"`) | Prazo do call for speakers. |
| `contact.email` / `contact.website` | texto | Contato do rodapé. Vazio = item escondido. |
| `communities` | lista de `{ name, url, icon? }` | Comunidades parceiras. Vazio = seção escondida. |

## Demais arquivos

| Arquivo | Formato de cada item |
|---|---|
| `speakers.json` | `{ name, photo, title, company, talk, bio, keynote?, social? }` (`social`: `linkedin`, `instagram`, `twitter`, `github`, `website`). |
| `schedule.json` | `{ time, title, speaker, track, level? }`. |
| `sponsors.json` | `{ name, logo, url?, tier, logoSize? }`. `tier`: `diamond`, `platinum`, `gold`, `silver`, `bronze`, `community`, `support` ou `partner`. |
| `organizers.json` | `{ name, photo, role?, subtitle?, social? }` (`social`: `linkedin`, `instagram`, `twitter`). |
| `volunteers.json` | Mesmo formato de `organizers.json`. |

Lista vazia (`[]`) esconde a seção. Os tipos completos estão em `src/regions/types.ts`.

## Como iniciar uma edição futura

1. Copie a pasta `src/editions/2027` para `src/editions/<ano>`.
2. Em `src/config/site.ts`, altere `CURRENT_EDITION` para o novo ano e a base de rota.
3. Atualize os imports de `EditionRegion` em `src/App.tsx` e crie o tema da nova edição se a marca mudar.
4. Mova a edição anterior para o arquivo: adicione-a em `PREVIOUS_EDITIONS` (`src/config/site.ts`).
