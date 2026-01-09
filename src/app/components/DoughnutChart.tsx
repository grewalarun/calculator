import { Doughnut } from "react-chartjs-2";
import styled, {useTheme} from "styled-components";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const ChartWrapper = styled.div`
  width: 280px;
  margin: 0 auto;
`;

interface EmiDoughnutChartProps {
  principal: number;
  interest: number;
}

const EmiDoughnutChart: React.FC<EmiDoughnutChartProps> = ({
  principal,
  interest,
}) => {
const theme = useTheme();
  const data = {
    labels: ["Principal Amount", "Interest Payable"],
    datasets: [
      {
        data: [principal, interest],
        backgroundColor: [theme.colors.success || "#22c55e",theme.colors.warning || "#3b82f6"],
        
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "50%", // donut thickness
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
        },
      },
    },
  };

  return (
    <ChartWrapper>
      <Doughnut data={data} options={options} />
    </ChartWrapper>
  );
};

export default EmiDoughnutChart;

