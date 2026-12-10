import './css/style.css'
import '@screenly/edge-apps/components'
import {
  getSetting,
  setupErrorHandling,
  setupSentry,
} from '@screenly/edge-apps'
import init from './app'

document.addEventListener('DOMContentLoaded', async () => {
  // The manifest documents enable_analytics as the switch for Sentry, and
  // setupSentry() in @screenly/edge-apps 26.8.0 doesn't read it.
  if (getSetting<string>('enable_analytics') !== 'false') {
    setupSentry('simple-message-app')
  }
  setupErrorHandling()
  await init()
})
