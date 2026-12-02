import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('Portfolio application', () => {
  it('renders the application without crashing', () => {
    render(<App />)
    expect(document.body).toBeInTheDocument()
  })

  it('positions Habeeb as a frontend developer', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/thoughtful, responsive web experiences/i)
    expect(document.querySelector('.availability')).toHaveTextContent(/Junior Frontend and React Developer/i)
  })

  it('renders primary navigation and selected projects', () => {
    render(<App />)
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(document.querySelectorAll('.project-card').length).toBeGreaterThan(0)
  })
})
