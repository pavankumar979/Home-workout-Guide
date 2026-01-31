function WorkoutCard({ workout }) {
  return (
    <div className="card">
      <h3>Day {workout.day}: {workout.title}</h3>
      <p>⏱ {workout.duration}</p>
      <p>🔥 {workout.difficulty}</p>

      <ul>
        {workout.exercises.map((exercise, index) => (
          <li key={index}>
            {exercise.name} - {exercise.reps}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default WorkoutCard;
