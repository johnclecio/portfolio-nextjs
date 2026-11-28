import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Página inicial', () => {
  it('deve renderizar a página corretamente', () => {
    render(<Home />);

    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});