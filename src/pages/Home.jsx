// src/pages/Home.jsx
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; // adjust path if needed
import ProgressCard from '../components/ProgressCard'; // if you still use it
import './Home.css'; // your existing or new styles

const Home = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // ── Your existing BMR state ──
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [gender, setGender] = useState('');
  const [bmr, setBmr] = useState(null);
  const [error, setError] = useState('');

  // ── New: Toggle for Diet Food section ──
  const [showDietFood, setShowDietFood] = useState(false);

  const calculateBMR = () => {
    setError('');
    setBmr(null);

    if (!age || !weight || !height || !gender) {
      setError('Please fill in all fields');
      return;
    }

    const ageNum = parseFloat(age);
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (isNaN(ageNum) || isNaN(weightNum) || isNaN(heightNum)) {
      setError('Please enter valid numbers');
      return;
    }

    let result;
    if (gender === 'male') {
      result = 88.362 + (13.397 * weightNum) + (4.799 * heightNum) - (5.677 * ageNum);
    } else if (gender === 'female') {
      result = 447.593 + (9.247 * weightNum) + (3.098 * heightNum) - (4.330 * ageNum);
    } else {
      setError('Please select gender');
      return;
    }

    setBmr(Math.round(result));
  };

  // Sample real diet food items (Indian healthy style, ~1800-2200 kcal day)
  const dietFoodItems = [
    { meal: "Early Morning", items: "Warm water with lemon + 5 soaked almonds", cal: "~80 kcal" },
    { meal: "Breakfast", items: "Oats upma with vegetables + 1 boiled egg or paneer bhurji", cal: "~400 kcal" },
    { meal: "Mid-Morning Snack", items: "Greek yogurt (curd) + handful of mixed berries or apple", cal: "~180 kcal" },
    { meal: "Lunch", items: "Brown rice / roti (2) + dal (lentils) + mixed veg sabzi + salad + raita", cal: "~550 kcal" },
    { meal: "Evening Snack", items: "Roasted chana (chickpeas) or makhana + green tea", cal: "~200 kcal" },
    { meal: "Dinner", items: "Grilled chicken / paneer tikka + 1 roti + lots of vegetables stir-fry", cal: "~500 kcal" },
    { meal: "Before Bed", items: "Warm turmeric milk (haldi doodh) or a small bowl of curd", cal: "~150 kcal" },
  ];

  return (
    <div className="home-page">
      <h1>Welcome, {user?.email || 'Fitness Enthusiast'}!</h1>

      <h2>Your Daily Goals</h2>
      <p>Achieved 4 / 7</p>
      <p>SMTWTFS</p>

      {/* ── Your existing BMR Calculator ── */}
      <div className="bmr-section">
        <h2>BMR Calculator</h2>
        <p>Basal Metabolic Rate (daily calories your body needs at rest)</p>

        <div className="bmr-form">
          <label>
            Age:
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 25" />
          </label>

          <label>
            Weight (kg):
            <input type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 70" />
          </label>

          <label>
            Height (cm):
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 170" />
          </label>

          <label>
            Gender:
            <select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </label>

          <button onClick={calculateBMR}>Calculate</button>

          {error && <p className="error">{error}</p>}

          {bmr !== null && (
            <div className="bmr-result">
              <p>Your BMR: <strong>{bmr} kcal/day</strong></p>
              <small>This is the estimated calories your body burns at complete rest.</small>
            </div>
          )}
        </div>
      </div>

      {/* ── New: Diet Food Section (toggle) ── */}
      <div className="diet-food-section">
        <button 
          className="diet-food-toggle"
          onClick={() => setShowDietFood(!showDietFood)}
        >
          {showDietFood ? 'Hide Diet Food Items' : 'View Diet Food Items'}
        </button>

        {showDietFood && (
          <div className="diet-food-content">
            <h3>Sample Healthy Indian Day (≈ 2000 kcal)</h3>
            <ul>
              {dietFoodItems.map((item, index) => (
                <li key={index}>
                  <strong>{item.meal}:</strong> {item.items} <small>({item.cal})</small>
                </li>
              ))}
            </ul>
            <small>Note: Adjust portion sizes based on your BMR and goal (maintain/lose/gain weight).</small>
          </div>
        )}
      </div>

      {/* ── Your original buttons ── */}
      <button onClick={() => navigate('/thirty-days')}>
        View Full 30-Day Plan
      </button>

      <button onClick={() => {
        logout();
        navigate('/login');
      }}>
        Logout
      </button>
    </div>
  );
};

export default Home;