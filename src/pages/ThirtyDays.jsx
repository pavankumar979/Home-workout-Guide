// src/pages/ThirtyDays.jsx
import React, { useState, useEffect } from 'react';
import { thirtyDayPlan } from '../data/Workout30.js';
import { useNavigate } from 'react-router-dom';
import './ThirtyDays.css'; // your existing CSS file

const ThirtyDays = () => {
  const navigate = useNavigate();

  // Load completed days from localStorage
  const [completedDays, setCompletedDays] = useState(() => {
    const saved = localStorage.getItem('completedDays');
    return saved ? JSON.parse(saved) : [];
  });

  // Save completed days whenever it changes
  useEffect(() => {
    localStorage.setItem('completedDays', JSON.stringify(completedDays));
  }, [completedDays]);

  const toggleDayCompletion = (dayNumber) => {
    setCompletedDays((prev) => {
      if (prev.includes(dayNumber)) {
        return prev.filter((d) => d !== dayNumber); // unmark
      } else {
        return [...prev, dayNumber]; // mark as done
      }
    });
  };

  return (
    <div className="thirty-days-page">
      <h1>30-Day Home Workout Challenge</h1>
      <p>Build strength, endurance, and habits — no equipment needed!</p>

      <div className="days-grid">
        {thirtyDayPlan.map((workout) => {
          const isCompleted = completedDays.includes(workout.day);
          return (
            <div
              key={workout.day}
              className={`day-card ${isCompleted ? 'completed' : ''}`}
              onClick={() => navigate(`/day-detail/${workout.day}`)}
            >
              <h3>Day {workout.day}</h3>
              <p>{workout.title}</p>
              <p>{workout.duration}</p>
              {isCompleted && (
                <div className="completed-badge">
                  ✅ Completed
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ThirtyDays;