import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

test('renders login screen on unauthenticated visit', async () => {
  render(<App />);
  await waitFor(() => {
    expect(screen.getByRole('heading', { name: /Sign In|Login|Welcome Back/i })).toBeInTheDocument();
  });
});
