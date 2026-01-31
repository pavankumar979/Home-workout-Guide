export default function Monthly() {
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];

  return (
    <div className="container">
      <h1>Monthly Workout Plan</h1>
      <p>Follow this weekly plan for a full month.</p>
      <ul>
        {weeks.map(week => (
          <li key={week} style={{ margin: '1rem 0', fontWeight: 'bold' }}>
            {week}: 5 workouts + 2 rest days
          </li>
        ))}
      </ul>
    </div>
  );
}
