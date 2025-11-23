import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getLinkStats } from "../service/api";

export default function Stats() {
  const { code } = useParams();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await getLinkStats(code);
      setStats(res.data);
    } catch (err) {
      console.error("Stats error:", err);
    }
  };

  if (!stats) return <h3>Loading...</h3>;

  return (
    <div className="container mt-4">
      <h2>Stats for: {code}</h2>
      <p><strong>URL:</strong> {stats.originalUrl}</p>
      <p><strong>Clicks:</strong> {stats.totalClicks}</p>
      <p><strong>Last Clicked:</strong> {stats.lastClicked || "-"}</p>
    </div>
  );
}
