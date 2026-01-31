// Add to state
const [userLevel, setUserLevel] = useState(localStorage.getItem('userLevel') || 'beginner');

// Add to useEffect
useEffect(() => {
  // ... existing code
  const level = localStorage.getItem('userLevel');
  if (level) setUserLevel(level);
}, []);

// Add setter
const setLevel = (level) => {
  setUserLevel(level);
  localStorage.setItem('userLevel', level);
};

// In Provider value
value={{ isAuthenticated, user, login, logout, userLevel, setLevel }}