import styled from 'styled-components';
import { Pagination, ItemsGrid, useData, Header, AppState } from './components';
import { useState } from 'react';

function buildFilterURL(filters) {
  const params = [];
  if (filters.status)
    params.push(`status=${encodeURIComponent(filters.status)}`);
  if (filters.gender)
    params.push(`gender=${encodeURIComponent(filters.gender)}`);
  if (filters.species)
    params.push(`species=${encodeURIComponent(filters.species)}`);
  if (filters.name) params.push(`name=${encodeURIComponent(filters.name)}`);
  if (filters.type) params.push(`type=${encodeURIComponent(filters.type)}`);

  return `https://rickandmortyapi.com/api/character/?${params.join('&')}`;
}

export function App() {
  const { isFetching, isError, setApiURL, setActivePage } = useData();
  const [filters, setFilters] = useState({
    status: '',
    gender: '',
    species: '',
    name: '',
    type: ''
  });

  function Change(field, value) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  function applyFilters() {
    const url = buildFilterURL(filters);
    setApiURL(url);
    setActivePage(0);
  }

  function resetFilters() {
    const emptyFilters = {
      status: '',
      gender: '',
      species: '',
      name: '',
      type: ''
    };
    setFilters(emptyFilters);

    const url = buildFilterURL(emptyFilters);
    setApiURL(url);
    setActivePage(0);
  }

  return (
    <Main>
      <Header
        filters={filters}
        onChange={Change}
        onApply={applyFilters}
        onReset={resetFilters}
      />

      <AppState />

      {!isFetching && !isError && (
        <>
          <ItemsGrid />

          <Pagination />
        </>
      )}
    </Main>
  );
}

const Main = styled.main`
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 20px 0;
  max-width: 80%;
  margin: 0 auto;

  @media (max-width: 1200px) {
    max-width: 95%;
  }

  @media (max-width: 930px) {
    max-width: 85%;
  }

  @media (max-width: 600px) {
    max-width: 90%;
  }
`;
