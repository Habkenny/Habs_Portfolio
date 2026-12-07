import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen, waitForElementToBeRemoved, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

afterEach(() => cleanup())

describe('Portfolio application', () => {
  it('renders the application without crashing', () => {
    const { container } = render(<App />)
    expect(container.querySelector('main')).toBeInTheDocument()
  })

  it('positions Habeeb as a junior frontend developer', () => {
    const { container } = render(<App />)
    expect(within(container).getByRole('heading', { level: 1 })).toHaveTextContent(/Junior Frontend Developer/i)
    expect(container.querySelector('.availability')).toHaveTextContent(/Junior Frontend and React Developer/i)
  })

  it('renders navigation and selected project cards', () => {
    const { container } = render(<App />)
    expect(within(container).getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(container.querySelectorAll('.project-card').length).toBeGreaterThan(0)
  })

  it('uses available screenshots and keeps a fallback preview for other projects', () => {
    const { container } = render(<App />)
    expect(within(container).getByRole('img', { name: 'Saalify interface screenshot' })).toBeInTheDocument()
    expect(container.querySelector('.project-visual__body strong')).toHaveTextContent('FocusDesk')
  })

  it('opens a project preview and closes it accessibly', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Preview Saalify details' }))

    const dialog = screen.getByRole('dialog', { name: 'Saalify' })
    expect(within(dialog).getByRole('img', { name: 'Saalify interface screenshot' })).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Live demo/i })).toHaveAttribute(
      'href',
      'https://saalify-modern-e-commerce-platform.vercel.app/',
    )

    const closed = waitForElementToBeRemoved(() => screen.queryByRole('dialog'))
    await user.click(within(dialog).getByRole('button', { name: 'Close Saalify preview' }))
    await closed

    await user.click(screen.getByRole('button', { name: 'Preview Saalify details' }))
    const reopened = waitForElementToBeRemoved(() => screen.queryByRole('dialog'))
    await user.keyboard('{Escape}')
    await reopened
  })
})
