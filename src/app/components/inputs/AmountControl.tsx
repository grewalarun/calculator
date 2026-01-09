import Input from "./Input";
import { Slider } from "./Slider";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

interface AmountControlProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?:string
  onChange: (value: number) => void;
}

const AmountControl = ({
  label,
  value,
  min = 10000,
  max = 1000000,
  step = 1000,
  unit,
  onChange,
}: AmountControlProps) => {
  const handleChange = (val: number) => {
    if (val >= min && val <= max) {
      onChange(val);
    }
  };


const formatCurrency = (value: number) =>
  `₹ ${value.toLocaleString("en-IN")}`;

  return (
    <Wrapper>
      <Input
        label={label}
        value={value}
        onChange={(e) => handleChange(Number(e.target.value))}
        placeholder="Enter amount"
      />
    {unit?value + ' ' + unit : formatCurrency(value)}
 

      <Slider
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => handleChange(Number(e.target.value))}
      />
    </Wrapper>
  );
};

export default AmountControl;
