import './css/style.css'
import '@screenly/edge-apps/components'
import {
  formatTime,
  getLocale,
  getTimeZone,
  isLightColor,
  setupBrandingLogo,
  setupErrorHandling,
  setupTheme,
} from '@screenly/edge-apps'
import init from './app'

const CLOCK_UPDATE_INTERVAL_MS = 1000

function setupClock(locale: string, timezone: string) {
  const timeEl = document.querySelector('[data-time]')
  if (!timeEl) return

  const updateClock = () => {
    const { hour, minute, dayPeriod } = formatTime(new Date(), locale, timezone)
    timeEl.textContent = dayPeriod
      ? `${hour}:${minute} ${dayPeriod}`
      : `${hour}:${minute}`
  }

  updateClock()
  setInterval(updateClock, CLOCK_UPDATE_INTERVAL_MS)
}

async function setupLogo() {
  const logoEl = document.querySelector<HTMLImageElement>('[data-logo]')
  if (!logoEl) return

  logoEl.onerror = () => logoEl.classList.add('is-hidden')
  try {
    logoEl.src = await setupBrandingLogo()
    logoEl.classList.remove('is-hidden')
  } catch {
    // Keep the logo hidden; an unattended screen must not show a broken image
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  setupErrorHandling()

  const { primary } = setupTheme()
  document.body.classList.toggle('is-light-brand', isLightColor(primary))

  const [locale, timezone] = await Promise.all([getLocale(), getTimeZone()])
  setupClock(locale, timezone)
  await setupLogo()

  await init()
})
