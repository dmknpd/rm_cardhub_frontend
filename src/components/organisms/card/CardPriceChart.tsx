import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useGetPriceHistoryQuery } from "../../../services/api/auction/auction.api";
import { Loader } from "../../atoms/Loader";
import { InfoContainer } from "../../molecules/InfoContainer";
import { useTheme } from "../../../hooks/theme/useTheme";

interface CardPriceChartProps {
  cardId: number;
}

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const CardPriceChart = ({ cardId }: CardPriceChartProps) => {
  const { data, isError, isLoading } = useGetPriceHistoryQuery(cardId);

  const { isLight } = useTheme();
  const textColor = isLight ? "#000" : "#fff";

  if (isLoading) {
    return <Loader />;
  }

  if (isError || !data?.data) {
    return <p>not found</p>;
  }

  const history = data.data;

  const labels = history.map((item) =>
    new Date(item.date).toLocaleDateString()
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: "Price",
        data: history.map((item) => item.price),
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: "index" as const,
        intersect: false,
      },
      title: {
        display: true,
        text: "Price History",
        font: { size: 20 },
        color: textColor,
      },
    },
    interaction: {
      mode: "nearest" as const,
      intersect: false,
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Date",
          font: { size: 16 },
          color: "#9CA3AF",
        },
        ticks: {
          color: textColor,
        },
      },
      y: {
        title: {
          display: true,
          text: "Price",
          font: { size: 16 },
          color: "#9CA3AF",
        },
        ticks: {
          stepSize: 1,
          color: textColor,
          callback: function (value: number | string) {
            return Number(value).toFixed(0);
          },
        },
      },
    },
  };

  return (
    <InfoContainer>
      <Line data={chartData} options={options} />
    </InfoContainer>
  );
};
