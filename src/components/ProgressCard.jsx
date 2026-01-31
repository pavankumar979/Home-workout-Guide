function ProgressCard() {
  return (
    <div className="progress-card">
      <h3>Your Daily Goals</h3>
      <p>Achieved 4 / 7</p>

      <div className="days">
        {["S","M","T","W","T","F","S"].map((d, i) => (
          <span key={i} className="day">{d}</span>
        ))}
      </div>
    </div>
  );
}

export default ProgressCard;
