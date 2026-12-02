import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, within } from '@testing-library/react'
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
})
