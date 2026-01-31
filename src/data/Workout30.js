// src/data/Workout30.js - Full 30-Day Plan
export const thirtyDayPlan = Array.from({ length: 30 }, (_, i) => {
  const dayNum = i + 1;
  let title = `Day ${dayNum}`;
  let focus = "Full Body";
  let duration = "25-30 min";
  let exercises = [];

  // Pattern: Strength days, Core days, Cardio days, Recovery every 7 days
  if (dayNum % 7 === 0) {
    title = `Active Recovery Day ${dayNum}`;
    focus = "Mobility & Light Stretch";
    duration = "15-20 min";
    exercises = [
      { name: "Cat-Cow Stretch", sets: 2, reps: "10 slow breaths" },
      { name: "Child's Pose to Downward Dog Flow", sets: 3, reps: "5 flows" },
      { name: "Standing Forward Fold", sets: 2, time: "30-60 sec" },
      { name: "Hip Circles (each direction)", sets: 2, reps: "10" },
      { name: "Arm Circles + Shoulder Rolls", sets: 2, reps: "10 each direction" },
      { name: "Gentle March in Place", sets: 1, time: "3-5 min" },
    ];
  } else if (dayNum <= 10) { // Week 1-2: Build base (beginner-friendly)
    title += " - Full Body Build";
    exercises = [
      { name: "Bodyweight Squats", sets: 3, reps: "10-12" },
      { name: "Modified Push-Ups (knees or wall)", sets: 3, reps: "8-10" },
      { name: "Reverse Lunges (alternating)", sets: 3, reps: "8 per leg" },
      { name: "Glute Bridges", sets: 3, reps: "12-15" },
      { name: "Plank Hold", sets: 3, time: "20-30 sec" },
      { name: "Bird-Dog (each side)", sets: 2, reps: "10" },
    ];
  } else if (dayNum <= 20) { // Week 3: Increase intensity
    title += " - Strength & Core Focus";
    exercises = [
      { name: "Sumo Squats", sets: 4, reps: "12-15" },
      { name: "Push-Ups (standard or elevated)", sets: 3, reps: "10-12" },
      { name: "Walking Lunges", sets: 3, reps: "10 per leg" },
      { name: "Single-Leg Glute Bridge (each side)", sets: 3, reps: "10" },
      { name: "Mountain Climbers", sets: 3, reps: "20 per side" },
      { name: "Bicycle Crunches", sets: 3, reps: "15 per side" },
      { name: "Plank Shoulder Taps", sets: 3, reps: "10 per side" },
    ];
  } else { // Week 4+: Peak & endurance
    title += " - Endurance & Power";
    exercises = [
      { name: "Jump Squats (or regular squats)", sets: 4, reps: "12-15" },
      { name: "Diamond Push-Ups or Tricep Dips (chair)", sets: 3, reps: "10-12" },
      { name: "Bulgarian Split Squats (rear foot elevated on couch)", sets: 3, reps: "8-10 per leg" },
      { name: "Superman Hold", sets: 3, time: "20-30 sec" },
      { name: "High Knees", sets: 4, time: "30 sec" },
      { name: "Russian Twists", sets: 3, reps: "20 per side" },
      { name: "Side Plank (each side)", sets: 3, time: "20-40 sec" },
    ];
  }

  return {
    day: dayNum,
    title,
    focus,
    duration,
    exercises,
    notes: dayNum % 7 === 0 ? "Rest or light walk — listen to your body!" : "Rest 30-60 sec between sets. Focus on form.",
  };
});