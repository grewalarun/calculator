// components/Slider.tsx
import styled from "styled-components";

export const Slider = styled.input.attrs({ type: "range" })`
  width: 100%;
  height: 6px;
  appearance: none;
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.border};
  outline: none;
  cursor: pointer;

  &::-webkit-slider-thumb {
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.button};
    cursor: pointer;
    box-shadow: 0 0 6px rgba(0, 0, 0, 0.3);
  }

  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.button};
    cursor: pointer;
  }
`;
