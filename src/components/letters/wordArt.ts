import type { Component } from 'vue'

/**
 * Картинки слов. Агент 5 кладёт файл `src/components/art/words/<id>.vue`
 * (id слова из `src/data/letters.ts`, например `arbuz.vue`), SVG viewBox="0 0 120 90".
 * Пока файла нет, WordCard рисует запасную плитку с крупной буквой.
 */
const modules = import.meta.glob<{ default: Component }>('@/components/art/words/*.vue', { eager: true })

const byId: Record<string, Component> = {}
for (const [path, mod] of Object.entries(modules)) {
  const id = path.split('/').pop()?.replace(/\.vue$/, '')
  if (id) byId[id] = mod.default
}

export function wordArt(id: string): Component | undefined {
  return byId[id]
}
