import { expect, test } from 'vitest'
import { render } from '@testing-library/react'
import { Inline } from './Prose'

test('renders *emphasis* and **strong** markers', () => {
  const { container } = render(<Inline text="a *b* and **c** d" />)
  expect(container.querySelector('em')).toHaveTextContent('b')
  expect(container.querySelector('strong')).toHaveTextContent('c')
  expect(container).toHaveTextContent('a b and c d')
})

test('leaves plain text untouched', () => {
  const { container } = render(<Inline text="2R > T + S" />)
  expect(container).toHaveTextContent('2R > T + S')
  expect(container.querySelector('em, strong')).toBeNull()
})
