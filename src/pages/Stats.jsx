
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getLinkStats } from "../service/api";

export default function Stats() {
  const { code } = useParams();
  const [stats, setStats] = useState([]);

  const fetchStats = async () => {
    try {
      const res = await getLinkStats(code);  // FIXED
      setStats(...res.data.data);   
      console.log(stats);        // FIX: your backend cons
    } catch (err) {
      console.error("Stats error:", err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) return <h3>Loading...</h3>;

  return (
    <div className="container mt-4">
      <h2>Stats for: {code}</h2>

      <p><strong>Original URL:</strong> {stats.url}</p>
      <p><strong>Total Clicks:</strong> {stats.total_clicks}</p>
      <p><strong>Last Clicked:</strong> {stats.created_at}</p>
    </div>
  );
}
