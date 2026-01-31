function StatCard() {
  return (
    <div className="stat-card">
      <h3>Workout Stats</h3>

      <div className="tabs">
        <button className="active">Day</button>
        <button>Week</button>
        <button>Month</button>
      </div>

      <div className="fake-graph">
        📈
      </div>
    </div>
  );
}

export default StatCard;
