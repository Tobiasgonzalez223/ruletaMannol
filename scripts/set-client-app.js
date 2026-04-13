/**
 * Sincroniza appId y appName con Capacitor y Android.
 * Uso:
 *   node scripts/set-client-app.js [appId] [appName]
 *   node scripts/set-client-app.js   (lee client-app.json)
 *
 * Ejemplo: node scripts/set-client-app.js com.mannol.ruleta "Ruleta Mannol"
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

async function main() {
  let appId, appName
  const args = process.argv.slice(2)
  if (args.length >= 2) {
    appId = args[0]
    appName = args[1]
  } else {
    const jsonPath = path.join(root, 'client-app.json')
    try {
      const data = JSON.parse(await fs.readFile(jsonPath, 'utf-8'))
      appId = data.appId
      appName = data.appName
    } catch (e) {
      console.error('Uso: node scripts/set-client-app.js <appId> <appName>')
      console.error('O crea client-app.json con { "appId": "...", "appName": "..." }')
      process.exit(1)
    }
  }

  const capConfig = `import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: '${appId}',
  appName: '${appName.replace(/'/g, "\\'")}',
  webDir: 'dist'
};

export default config;
`

  const stringsXml = `<?xml version='1.0' encoding='utf-8'?>
<resources>
    <string name="app_name">${escapeXml(appName)}</string>
    <string name="title_activity_main">${escapeXml(appName)}</string>
    <string name="package_name">${escapeXml(appId)}</string>
    <string name="custom_url_scheme">${escapeXml(appId)}</string>
</resources>
`

  await fs.writeFile(path.join(root, 'capacitor.config.ts'), capConfig)
  await fs.writeFile(
    path.join(root, 'android', 'app', 'src', 'main', 'res', 'values', 'strings.xml'),
    stringsXml
  )
  console.log('Actualizado: capacitor.config.ts y android/.../strings.xml')
  console.log('  appId:', appId)
  console.log('  appName:', appName)
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
