import styled from 'styled-components';
import { Logo } from './Logo';
import { Filters } from './Filters';

export function Header({ filters, onChange, onApply, onReset }) {
  return (
    <HeaderContainer>
      <Logo />
      <Filters
        filters={filters}
        onChange={onChange}
        onApply={onApply}
        onReset={onReset}
      />
    </HeaderContainer>
  );
}

const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 950px) {
    flex-direction: column;
    gap: 30px;
  }
`;
