# Проект: детская игра «учимся читать» (крокодил, 3–4 года)

Vite + Vue 3 (`<script setup lang="ts">`) + TypeScript + Tailwind 3 + Pinia + Vue Router; Android через Capacitor.
Над проектом работают несколько агентов: **сначала прочитай `ROADMAP.md` и `BACKLOG.md`** и запиши себя в таблицу.

- Сборка и проверка типов: `npm run build`. Dev-галерея рисунков: `/art`.
- Все игры — SVG-сцены 440×320, анимации на CSS, перетаскивание через pointer events.
- Ребёнок не читает инструкции: всё голосом (`useAudio().sayLine`). Звук раньше названия буквы.
- Не пушить в `main` напрямую: ветка `agent-N/...`, перед пушем `git fetch && git rebase origin/main`.
- Никаких токенов и секретов в репозитории, в remote-URL и в файлах.
