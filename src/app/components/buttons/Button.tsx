// components/Button.tsx
import styled from "styled-components";

export const Button = styled.button`
  padding: 14px 24px;
  border-radius: 10px;
  border: none;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;

  background-color: ${({ theme }) => theme.colors.button};
  color: white;

  transition: transform 0.2s ease, opacity 0.2s ease;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;
