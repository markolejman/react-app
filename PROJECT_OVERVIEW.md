# PROJECT_OVERVIEW

## Syfte

En snabb, lokal todo-app med **kategorier**. Varje kategori har sin egen todo-lista (t.ex. Work, Home). Du kan lägga till uppgifter, ändra texten, markera dem som klara, ta bort dem och ändra ordning. Allt sparas i `localStorage`.

## Arkitektur

- **Frontend only.** Ingen backend.
- Vite + React 19 + TypeScript (strict).
- `index.html` innehåller en statisk första vy (kategorier + formulär + tom lista) och länkar CSS direkt, så sidan syns innan JavaScript är klart.
- `src/main.tsx` monterar `<App />`.
- `src/App.tsx` sätter ihop formulär, kategori-pills, kategorirubrik med namnbyte, lista, sidfot och modaler.
- `src/hooks/useTodos.ts` äger både kategori- och todo-state.
- `src/lib/todo-storage.ts` läser och skriver `localStorage` defensivt, med migrering från den äldre nyckeln `ITEMS`.
- `src/components/` innehåller UI-komponenterna.
- `src/types/todo.ts` beskriver `Category`, `Todo` och `AppData`.
- GitHub Pages-deploy sker via `.github/workflows/deploy.yml`. Vite använder `base: "/react-app/"`.

## Tema, färgpalett och typografi

- Ljus, minimal layout med maxbredd 400px på `body`.
- **Endast dessa färger** (CSS-variabler i `src/styles.css`):
  - Aetheria `#CCD3DD`
  - White Lilac `#E6E9EE`
  - Glacial `#D9DDE3`
  - Fog `#F2F3F5`
  - Alabaster `#FAFBFB`
  - Black `#000000` (text)
- Bakgrund: gradient med Alabaster / Fog / White Lilac.
- Aktiv kategori-pill: White Lilac + Aetheria-kant.
- Add-, Delete-, Create- och Save-knappar: Aetheria-bakgrund, svart text, samma form som tidigare. Sekundär/Cancel: Alabaster med Glacial-kant.
- Input: Fog-bakgrund, Glacial-kant, Aetheria vid fokus.
- Typsnitt: `system-ui, "Segoe UI", sans-serif`. Inga externa fonter.

## Nyckelfunktioner

- Kategorier visas som **små pills ovanför todo-input**. Klicka på en pill för att visa den kategorins todos.
- **Plus-knappen** öppnar en modal där du skriver kategorinamn och skapar kategorin.
- Varje kategori har en egen todo-lista. Rubriken visar bara kategorinamnet (diskret färg) plus en liten penna. Pennan öppnar en modal där namnet kan ändras och sparas.
- Skapa todo (tomma eller whitespace-only värden ignoreras) i aktiv kategori.
- Ändra todo-text via pennan bredvid Delete. Pennan öppnar en modal där texten kan sparas. Tom eller whitespace-only text sparas inte.
- Markera som klar / inte klar.
- Ta bort todo.
- Dra för att ändra ordning på **todos** (grip-handle, ghost-overlay à la Cletter CV Studio — utan upp/ner-pilar).
- Kort highlight efter drop.
- Radera aktiv kategori via × på pillen + bekräftelsemodal: kategorin **och alla dess todos** tas bort. Det framgår i modaltexten. Sista kategorin kan inte raderas.
- Persistens i `localStorage` under nyckeln `TODO_APP_DATA`.
- Tom lista visar `No Todos`.
- Ogiltig sparad data kraschar inte appen. Äldre data under `ITEMS` migreras till en default-kategori `General`.

## Viktiga kodbeslut

- Första laddningen ska visa UI direkt. Därför ligger formuläret i HTML, CSS laddas från `<head>`, tunga bibliotek är borttagna, och inga externa fonter blockerar renderingen.
- Bakgrunden är CSS, inte WebGL.
- Todo-id och kategori-id är UUID-strängar från `crypto.randomUUID()`.
- Drag-and-drop använder `@dnd-kit/react` med `DragOverlay` för ghost-klon (samma UX-idé som Cletter section order, men utan Chevron-pilar).
- Ikoner är små inline-SVG:er.
- Bekräftelsemodal (`ConfirmModal`) och textmodal (`NewCategoryModal`) med fokusfälla och Escape för att stänga. Samma modal används för att skapa kategori, byta kategorinamn och ändra todo-text.

## Teknologistack

- React 19 + React DOM
- TypeScript strict
- Vite 6
- `@vitejs/plugin-react-swc`
- `@dnd-kit/react`
- ESLint

## Konventioner

- Komponentfiler: PascalCase, `.tsx`.
- Named exports för UI-komponenter; default export för `App`.
- State ligger i `useTodos`. Barnkomponenter får data och callbacks via props.
- Stilar ligger i `src/styles.css`.
- Starta lokalt med `npm run dev` och öppna `http://localhost:5173/react-app/`.
- `npm run typecheck`, `npm run lint` och `npm run build` ska gå igenom innan större ändringar betraktas som klara.
