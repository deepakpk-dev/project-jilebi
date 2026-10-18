import { fireEvent, render, screen } from '@testing-library/react'
import Nav from './Nav'

jest.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => (key: string) => key,
}))
jest.mock('@/i18n/navigation', () => ({
  usePathname: () => '/',
  Link: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a>,
}))

it('closes the mobile menu and unlocks scrolling at the homepage desktop breakpoint', () => {
  const previousWidth = window.innerWidth
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 800 })
  const { unmount } = render(<><main className="cosmic-home" /><Nav /></>)
  fireEvent.click(screen.getByRole('button', { name: 'open_menu' }))
  expect(document.body.style.overflow).toBe('hidden')

  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 950 })
  fireEvent(window, new Event('resize'))

  expect(screen.getByRole('button', { name: 'open_menu' })).toHaveAttribute('aria-expanded', 'false')
  expect(document.body.style.overflow).toBe('')
  unmount()
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: previousWidth })
})
