import { readFileSync } from 'node:fs'
const rows = JSON.parse(readFileSync(process.argv[2], 'utf8'))
if (!Array.isArray(rows)) throw new Error('Missing detector output')
console.log('# Unslop · NOIR')
console.log('Сигналов для ручной проверки — ' + rows.length)
console.log('Автоматическая проверка src без удалённого канона. Зелёный статус означает успешный запуск.')
console.log('\n| Приоритет | Правило | Файл в src | Строка |\n|---|---|---|---|')
for (const row of rows.slice(0,500)) {
  const file = row.file.replace(/[^a-zA-Z0-9./_-]/g, '_')
  console.log('| ' + [row.severity,row.rule,file,row.line].join(' | ') + ' |')
}
if (rows.length > 500) console.log('\nПоказаны первые 500 записей.')
