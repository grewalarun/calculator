import { Bar } from "react-chartjs-2";
import styled, { useTheme } from "styled-components";
import { type YearlyEmiData } from "../../utils/generateYearlyEmiData";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

const ChartWrapper = styled.div`
  max-width: 100%;
  width: 100%;
  margin: 10px auto;
`;

interface Props {
  data: YearlyEmiData[];
}

const YearlyEmiBarChart: React.FC<Props> = ({ data }) => {
  const theme = useTheme();

  const chartData = {
    labels: data.map((d) => `Year ${d.year}`),
    datasets: [
      {
        label: "Principal Paid",
        data: data.map((d) => d.principalPaid),
        backgroundColor: theme.colors.success || "#22c55e",
        stack: "emi",
      },
      {
        label: "Interest Paid",
        data: data.map((d) => d.interestPaid),
        backgroundColor: theme.colors.warning || "#3b82f6",
        stack: "emi",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          color: theme.colors.text,
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx: any) =>
            `${ctx.dataset.label}: ₹${ctx.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: theme.colors.text,
        },
        grid: {
          display: false,
        },
      },
      y: {
        stacked: true,
        ticks: {
          color: theme.colors.text,
          callback: (value: any) => `₹${value.toLocaleString()}`,
        },
        grid: {
          color: theme.colors.border,
        },
      },
    },
  };

  return (
    <ChartWrapper>
      <Bar data={chartData} options={options} />
    </ChartWrapper>
  );
};

export default YearlyEmiBarChart;
