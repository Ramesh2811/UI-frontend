import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders clothes shop', () => {
  render(<App />);
  const titleElement = screen.getByText(/clothes shop/i);
  expect(titleElement).toBeInTheDocument();
});