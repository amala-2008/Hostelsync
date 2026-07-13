import "./StatCard.css";

function StatCard({
  title,
  value,
  subtitle,
  icon,
  color = "blue",
}) {
  return (
    <div className={`stat-card ${color}`}>

      <div className="stat-icon">
        {icon}
      </div>

      <div className="stat-info">

        <h4>{title}</h4>

        <h2>{value}</h2>

        <p>{subtitle}</p>

      </div>

    </div>
  );
}

export default StatCard;