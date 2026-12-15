import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../i18n/LanguageContext';
import Home from '../pages/Home';

const renderHome = (language: 'en' | 'pt-BR') => {
  window.localStorage.setItem('alan-portfolio-language', language);

  return render(
    <LanguageProvider>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </LanguageProvider>,
  );
};

afterEach(() => {
  window.localStorage.clear();
});

test('renders the portfolio positioning in English', () => {
  renderHome('en');

  expect(
    screen.getByRole('heading', {
      name: /I design systems that make complex software easier to build, understand and evolve/i,
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Software Architect \\| AI Engineering & Open Source Developer Tools/i),
  ).toBeInTheDocument();
  expect(screen.getByText('Coding agents')).toBeInTheDocument();
  expect(screen.getByText('Retrieval benchmarks')).toBeInTheDocument();
  expect(
    screen.queryByRole('img', { name: /conceptual architecture map/i }),
  ).not.toBeInTheDocument();
});

test('renders the portfolio positioning in Brazilian Portuguese', () => {
  renderHome('pt-BR');

  expect(
    screen.getByRole('heading', {
      name: /Eu projeto sistemas que tornam software complexo mais fácil de construir, entender e evoluir/i,
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Arquiteto de Software • Engenharia de IA • Ferramentas Open Source para Desenvolvedores/i),
  ).toBeInTheDocument();
  expect(screen.getByText('Agentes de código')).toBeInTheDocument();
  expect(screen.getByText('Benchmarks de retrieval')).toBeInTheDocument();
  expect(
    screen.queryByRole('img', { name: /mapa conceitual de arquitetura/i }),
  ).not.toBeInTheDocument();
});

test('links featured work to stable case-study routes and independent evidence', () => {
  renderHome('pt-BR');
  expect(screen.getByRole('heading', { name: 'Projetos open source em destaque' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'FetchCore' })).toHaveAttribute('href', '/ProjectDetails/6');
  expect(screen.getByRole('link', { name: 'RunnerOps' })).toHaveAttribute('href', '/ProjectDetails/1');
  expect(screen.getByRole('link', { name: 'Ver a validação multiplataforma' })).toHaveAttribute('href', 'https://github.com/oalangomes/fetchcore/pull/295');
});
