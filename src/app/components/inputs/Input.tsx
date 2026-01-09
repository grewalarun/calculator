import React from "react";
import { StyledInput, InputWrapper, Label } from "./StyledInput";

interface InputProps {
  label?: string;
  value: number | string;
  min?:number;
  max?:number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: "text" | "number";
}

const Input: React.FC<InputProps> = ({
  label,
  value,
  min,
  max,
  onChange,
  placeholder,
  type = "number",

}) => {
  
  return (
    <InputWrapper>
      {label && <Label>{label}</Label>}
      <StyledInput
        type={type}
        value={value}
        min={min}
        max={max}
        onChange={onChange}
        placeholder={placeholder}
      />
    </InputWrapper>
  );
};

export default Input;
