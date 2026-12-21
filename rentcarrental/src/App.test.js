import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AutoRent hero heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/AutoRent; Fast/i);
  expect(headingElement).toBeInTheDocument();
});
