// src/pages/DayDetail.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { thirtyDayPlan } from '../data/Workout30.js';

const DayDetail = () => {
  const { day } = useParams(); // from URL /day-detail/:day
  const workout = thirtyDayPlan.find(w => w.day === parseInt(day));
  const navigate = useNavigate();

  if (!workout) return <p>Day not found</p>;

  return (
    <div className="day-detail">
      <h1>Day {workout.day}: {workout.title}</h1>
      <p>Focus: {workout.focus} | {workout.duration}</p>
      
      <ul>
        {workout.exercises.map((ex, idx) => (
          <li key={idx}>
            <strong>{ex.name}</strong>: {ex.sets} sets × {ex.reps || ex.time}
          </li>
        ))}
      </ul>
      
      <p>{workout.notes}</p>
      
      <button onClick={() => navigate('/home')}>Back to Home</button>
      {/* Optional: Mark as complete button that updates progress */}
    </div>
  );
};

export default DayDetail;