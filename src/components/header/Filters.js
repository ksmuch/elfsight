import styled from 'styled-components';
import Select, { components } from 'react-select';
import { CustomSelect } from './CustomSelect';

/**
 * Пример пропсов:
 *  - filters: объект с полями { name, status, gender, species }
 *  - onChange: функция (name, value) => void
 *  - onApply: функция для применения фильтра
 *  - onReset: функция для сброса фильтра
 */
export function Filters({ filters, onChange, onApply, onReset }) {
  let speciesOptions = [
    'Alien',
    'Animal',
    'Cronenberg',
    'Disease',
    'Human',
    'Humanoid',
    'Mythological Creature',
    'Poopybutthole',
    'Robot',
    'Unknown'
  ];
  let statusOptions = ['Alive', 'Dead', 'Unknown'];
  let genderOptions = ['Male', 'Female', 'Genderless', 'Unknown'];

  const handleSelectChange = (filterName) => (selectedOption) => {
    onChange(filterName, selectedOption ? selectedOption.value : '');
  };

  return (
    <FiltersPanel>
      <CustomSelect
        options={statusOptions}
        placeholder="Status"
        value={
          filters.status
            ? { value: filters.status, label: filters.status }
            : null
        }
        onChange={handleSelectChange('status')}
      />
      <CustomSelect
        options={genderOptions}
        placeholder="Gender"
        value={
          filters.gender
            ? { value: filters.gender, label: filters.gender }
            : null
        }
        onChange={handleSelectChange('gender')}
      />
      <CustomSelect
        options={speciesOptions}
        placeholder="Species"
        value={
          filters.species
            ? { value: filters.species, label: filters.species }
            : null
        }
        onChange={handleSelectChange('species')}
      />
      <Input
        id="name"
        type="text"
        placeholder="Name"
        value={filters.name}
        onChange={(e) => onChange('name', e.target.value)}
      />
      <Input
        id="type"
        type="text"
        placeholder="Type"
        value={filters.type}
        onChange={(e) => onChange('type', e.target.value)}
      />
      <ButtonRow>
        <ButtonApply type="button" onClick={onApply} primary>
          Apply
        </ButtonApply>
        <ButtonReset type="button" onClick={onReset}>
          Reset
        </ButtonReset>
      </ButtonRow>
    </FiltersPanel>
  );
}

const FiltersPanel = styled.form`
  display: flex;
  flex-wrap: wrap;
  width: 560px;
  height: 90px;
  gap: 10px;

  @media (max-width: 950px) {
    width: 480px;
    height: 95px;
    gap: 15px;
  }

  @media (max-width: 530px) {
    width: 240px;
    height: 370px;
    gap: 15px;
  }
`;

const Option = styled.option`
  color: #b3b3b3;
`;

const Input = styled.input`
  width: 180px;
  height: 40px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #83bf46;
  background: #263750;
  font-size: 16px;
  color: #fff;
  text-overflow: ellipsis;

  &:hover {
    background: #334466;
  }

  &:focus {
    outline: none;
    background: #334466;
  }

  &::placeholder {
    color: #b3b3b3; // ваш желаемый цвет
  }

  @media (max-width: 950px) {
    width: 150px;
  }

  @media (max-width: 530px) {
    width: 100%;
  }
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 10px;

  @media (max-width: 530px) {
    width: 100%;
    flex-direction: column;
    gap: 15px;
  }
`;

const ButtonApply = styled.button`
  width: 85px;
  height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #83bf46;
  background-color: inherit;
  font-size: 16px;
  color: #83bf46;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    border: none;
    background-color: #83bf46;
    color: #f5f5f5;
  }

  @media (max-width: 950px) {
    width: 70px;
  }

  @media (max-width: 530px) {
    width: 100%;
  }
`;

const ButtonReset = styled.button`
  width: 85px;
  height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #ff5152;
  background-color: inherit;
  font-size: 16px;
  color: #ff5152;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    border: none;
    background-color: #ff5152;
    color: #f5f5f5;
  }

  @media (max-width: 950px) {
    width: 70px;
  }

  @media (max-width: 530px) {
    width: 100%;
  }
`;
