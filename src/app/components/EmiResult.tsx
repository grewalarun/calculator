import styled from "styled-components";
import EmiDoughnutChart from "./DoughnutChart";

const Card = styled.div`
  margin-top: 24px;
  padding: 20px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.inputbackground};
  border: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;
`;

const Amount = styled.div`
  font-size: 60px;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.heading};
`;

interface EmiResultProps {
  emi: number;
  totalpayable: number;
  principle: number;
}

const formatCurrency = (value: number) =>
  `₹ ${value.toLocaleString("en-IN")}`;

const EmiResult = ({ emi,totalpayable, principle }: EmiResultProps) => {

  return (
    <Card>
      <p>Your Monthly EMI</p>
      <Amount>₹ {emi.toLocaleString("en-IN")}</Amount>

      <EmiDoughnutChart principal={principle} interest={totalpayable-principle}/>
      <p >Total amount payable</p>
      <h2 className="text-cyan-700 text-[28px] font-bold">{formatCurrency(totalpayable)}</h2>
      <p >Total Interest payable</p>
      <h2 className="text-amber-700 text-[30px] font-bold">{formatCurrency(totalpayable - principle)}</h2>
    
    </Card>
  );
};

export default EmiResult;
