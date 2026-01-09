// components/Input.tsx
import styled from "styled-components";

export const StyledInput = styled.input<{ hasError?: boolean }>`
  padding: 14px 16px;
  border-radius: 10px;
  font-size: 16px;
  
  box-sizing: border-box;
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.inputbackground};

  outline: none;
  width: 200px;

  &:focus {
    border-color: ${({ theme }) => theme.colors.button};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.text};
    opacity: 0.6;
  }
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.heading};
`;
