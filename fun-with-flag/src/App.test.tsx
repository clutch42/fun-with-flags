import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Fun with Flags title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Fun with Flags/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders score display', () => {
  render(<App />);
  const scoreElement = screen.getByText(/Score:/i);
  expect(scoreElement).toBeInTheDocument();
});

test('renders question counter', () => {
  render(<App />);
  const questionElement = screen.getByText(/Question.*of.*20/i);
  expect(questionElement).toBeInTheDocument();
});
