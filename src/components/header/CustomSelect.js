import styled from 'styled-components';
import Select, { components } from 'react-select';

const ClearIndicator = (props) => {
  return (
    <components.ClearIndicator {...props}>
      <ClearIcon>✕</ClearIcon>
    </components.ClearIndicator>
  );
};

const DropdownIndicator = (props) => {
  const { menuIsOpen } = props.selectProps;

  return (
    <components.DropdownIndicator {...props}>
      <svg
        width="20"
        height="20"
        style={{
          transition: 'transform 0.2s',
          transform: menuIsOpen ? 'rotate(180deg)' : 'rotate(0deg)'
        }}
      >
        <path
          d="M5 8l5 5 5-5"
          stroke="#b3b3b3"
          strokeWidth="2"
          fill="none"
          fillRule="evenodd"
        />
      </svg>
    </components.DropdownIndicator>
  );
};

const CustomDropdownIndicator = (props) => {
  // Показать стрелку только если нет выбранного значения
  const { menuIsOpen } = props.selectProps;

  return !props.hasValue || menuIsOpen ? (
    <DropdownIndicator {...props} />
  ) : null;
};

const CustomClearIndicator = (props) => {
  const { menuIsOpen } = props.selectProps;

  return !menuIsOpen ? <ClearIndicator {...props} /> : null;
};

const customStyles = {
  menuList: (base) => ({
    ...base,
    maxHeight: '165px',
    overflowY: 'auto',
    padding: 0
  }),
  menu: (provided) => ({
    ...provided,
    backgroundColor: '#fff',
    borderRadius: 8,
    border: '1px solid #D9D9D9',
    boxShadow: '1px 1px 4px #0C0C0D1A',
    padding: 0,
    marginTop: 5,
    overflow: 'hidden'
  }),
  option: (provided, state) => ({
    ...provided,
    fontWeight: state.isSelected ? 'bold' : 'normal',
    color: '#1e1e1e',
    cursor: 'pointer',
    padding: 7,
    margin: 0,
    backgroundColor: state.isFocused ? '#83BF4633' : '#fff'
  }),
  control: (provided, state) => ({
    ...provided,
    backgroundColor: state.isFocused ? '#334466' : '#263750',
    '&:hover': {
      backgroundColor: '#334466'
    },
    color: '#fff',
    borderColor: state.isFocused ? '#83bf46' : '#83bf46 !important',
    width: '100%',
    height: 40,
    borderRadius: 8,
    padding: '0 6px',
    outline: state.menuIsOpen ? 'none' : 'none',
    boxShadow: 'none'
  }),
  singleValue: (provided, state) => ({
    ...provided,
    color: '#fff'
  }),
  input: (provided, state) => ({
    ...provided,
    color: '#fff'
  }),
  dropdownIndicator: (provided, state) => ({
    ...provided,
    transform: state.menuIsOpen ? 'rotate(180deg)' : 'none'
  }),
  placeholder: (provided) => ({
    ...provided,
    color: '#b3b3b3'
  })
};

const SelectWrapper = styled.div`
  width: 180px;

  @media (max-width: 950px) {
    width: 150px;
  }

  @media (max-width: 530px) {
    width: 100%;
  }
`;

export function CustomSelect({ options, placeholder, value, onChange }) {
  return (
    <SelectWrapper>
      <Select
        options={options.map((opt) => ({
          value: opt,
          label: opt
        }))}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        styles={customStyles}
        isClearable={true}
        components={{
          IndicatorSeparator: () => null,
          DropdownIndicator: CustomDropdownIndicator,
          ClearIndicator: CustomClearIndicator
        }}
      />
    </SelectWrapper>
  );
}

const ClearIcon = styled.div`
  cursor: pointer;
  color: #f5f5f5;

  &:hover {
    color: #83bf46;
  }
`;
