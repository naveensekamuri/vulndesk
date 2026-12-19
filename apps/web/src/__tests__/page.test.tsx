import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '../app/page'

test('home page shows the title and the explore button', () => {
  render(<Page />)
  expect(screen.getByRole('heading', { level: 1, name: 'VulnDesk' })).toBeDefined()
  expect(screen.getByRole('button', { name: 'Explore vulnerabilities' })).toBeDefined()
})
