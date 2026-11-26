import { render, screen } from '@testing-library/react';
import './i18n';
import App from './App';

test('affiche le nom et les sections principales', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Hugo Brajdic' })).toBeInTheDocument();
  expect(document.getElementById('works')).toBeInTheDocument();
  expect(document.getElementById('creations')).toBeInTheDocument();
  expect(document.getElementById('favorites')).toBeInTheDocument();
  expect(document.getElementById('contact')).toBeInTheDocument();
});
