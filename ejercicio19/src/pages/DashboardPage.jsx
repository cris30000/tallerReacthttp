import { useEffect, useState } from "react";
import { getCounts } from "../services/api";
import Loader from "../components/Loader";
import InfoCard from "../components/InfoCard";
import styles from "../styles/DashboardPage.module.css";

import { FaUsers } from "react-icons/fa";
import { MdTv } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";

const DashboardPage = () => {
  const [counts, setCounts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCounts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getCounts();
        setCounts(data);
      } catch (err) {
        setError("Error cargando información del dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadCounts();
  }, []);

  if (loading) return <Loader />;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;
  if (!counts) return <Loader />;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Rick and Morty Dashboard</h1>
        <p>Resumen general de la API</p>
      </div>

      <div className={styles.cards}>
        <InfoCard
          title="Personajes"
          value={counts.characters}
          icon={FaUsers}
          colorClass="blue"
        />

        <InfoCard
          title="Episodios"
          value={counts.episodes}
          icon={MdTv}
          colorClass="pink"
        />

        <InfoCard
          title="Ubicaciones"
          value={counts.locations}
          icon={FaMapMarkerAlt}
          colorClass="green"
        />
      </div>
    </div>
  );
};

export default DashboardPage;