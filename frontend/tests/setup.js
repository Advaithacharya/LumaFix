// Vitest setup for JSDOM
import { vi } from 'vitest'
import '@testing-library/jest-dom/vitest'

class MockIntersectionObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
}

// @ts-ignore
global.IntersectionObserver = MockIntersectionObserver

// Silence React Router warnings in tests
vi.spyOn(console, 'warn').mockImplementation((...args) => {
  const msg = String(args[0] || '')
  if (
    msg.includes('React Router Future Flag') ||
    msg.includes('You should call navigate()')
  ) {
    return
  }
  // @ts-ignore
  consoleWarnOrig(...args)
})
const consoleWarnOrig = console.warn
