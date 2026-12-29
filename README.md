# BilQuiz

Lagquiz för bilresan. Ett lag läser frågan, de andra gissar.

## Spel

- **Huvudstäder** – landet visas, läsaren tar fram huvudstaden och ger poäng.
- **Tärningsquiz** – kategoritärningen visar två färger och spelaren väljer en av dem. Poängtärningen visar 1 för poängchans eller är blank. Först med alla fem kategorier vinner. Frågor kan läsas upp på svenska.

## Frågor och svårighetsgrad

Varje fråga har `difficulty`: `enkel`, `medel` eller `svar`.

- **enkel** – vardagskunskap och mycket kända fakta
- **medel** – allmänbildning som många vuxna kan
- **svar** – precisa årtal, mer ovanliga namn och detaljer

`questionsForCategory(categoryId, difficulty)` kan filtrera på nivå. Spelet använder i dag alla nivåer.

## Databas

Appen skapar en egen databas i webbläsaren (`bilquiz`) första gången den öppnas. Den innehåller:

- `capitals` – huvudstäder
- `games` och `teams` – spelomgångar och poäng
- `meta` – senaste lag och poäng, så spelet kan fortsätta efter omladdning

Ingen extern databasserver behövs.

## Utveckling

```sh
npm install
npm run dev
```
