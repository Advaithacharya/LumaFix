import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Landing from '../src/pages/Landing'

describe('Landing page', () => {
  it('renders hero title', () => {
    render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>
    )
    expect(screen.getByText(/Smart Campus IT Helpdesk/i)).toBeInTheDocument()
  })
})
