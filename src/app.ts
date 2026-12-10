import {
  formatLocalizedDate,
  getLocale,
  getSettingWithDefault,
  getTimeZone,
  signalReady,
} from '@screenly/edge-apps'

const LONG_HEADER_CHARS = 24
const VERY_LONG_HEADER_CHARS = 48

// The header is customer free text; a long one steps down in size instead
// of wrapping off the canvas
export function getHeaderSizeClass(text: string): string {
  if (text.length > VERY_LONG_HEADER_CHARS) return 'is-very-long'
  if (text.length > LONG_HEADER_CHARS) return 'is-long'
  return ''
}

const BODY_SIZE_CLASSES = ['is-dense', 'is-denser'] as const

function isOverflowing(el: HTMLElement): boolean {
  return el.scrollHeight > el.clientHeight + 1
}

// The body is customer free text of any length; step the size down until it
// fits, and mark it when even the smallest step overflows so CSS can fade it
export async function fitBody(el: HTMLElement) {
  await document.fonts?.ready
  el.classList.remove(...BODY_SIZE_CLASSES, 'is-overflowing')
  for (const sizeClass of BODY_SIZE_CLASSES) {
    if (!isOverflowing(el)) return
    el.classList.remove(...BODY_SIZE_CLASSES)
    el.classList.add(sizeClass)
  }
  el.classList.toggle('is-overflowing', isOverflowing(el))
}

export default async function init() {
  const messageHeader = getSettingWithDefault<string>(
    'message_header',
    'Simple Message App',
  )
  const messageHeaderEl =
    document.querySelector<HTMLHeadingElement>('#message-header')!
  messageHeaderEl.classList.remove('is-long', 'is-very-long')
  const sizeClass = getHeaderSizeClass(messageHeader)
  if (sizeClass) messageHeaderEl.classList.add(sizeClass)
  messageHeaderEl.textContent = messageHeader

  const messageBody = getSettingWithDefault<string>(
    'message_body',
    'A simple message app allows users to display text on a screen, making it a\nbasic tool for digital signage. Users can input and edit both the heading\nand message body directly from the Screenly dashboard.\n',
  )
  const messageBodyEl = document.querySelector<HTMLDivElement>('#message-body')!
  messageBodyEl.textContent = messageBody
  await fitBody(messageBodyEl)

  const dateBadgeEl = document.querySelector<HTMLDivElement>('#date-badge')!
  const [locale, timezone] = await Promise.all([getLocale(), getTimeZone()])
  const now = new Date()
  dateBadgeEl.textContent = formatLocalizedDate(now, locale, {
    month: 'long',
    year: 'numeric',
    timeZone: timezone,
  })

  signalReady()
}
