import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

const INITIAL_ISSUES = [
  { id: 1, title: 'Broken streetlights on MG Road stretch', category: 'Infrastructure', priority: 'High', status: 'Open', reporter: 'Ravi Kumar', location: 'MG Road, Zone-2', date: '2024-02-10', description: 'Multiple streetlights are non-functional causing safety concerns at night.' },
  { id: 2, title: 'Water supply disruption in Sector 4', category: 'Public Services', priority: 'Critical', status: 'In Progress', reporter: 'Priya Sharma', location: 'Sector 4, Block-B', date: '2024-02-12', description: 'No water supply for the past 3 days. Residents are facing severe issues.' },
  { id: 3, title: 'Pothole near City Mall entrance', category: 'Infrastructure', priority: 'Medium', status: 'Resolved', reporter: 'Arjun Mehta', location: 'City Mall Road', date: '2024-02-08', description: 'Deep pothole causing vehicle damage and traffic slowdown.' },
  { id: 4, title: 'Park benches and equipment damaged', category: 'Amenities', priority: 'Low', status: 'Open', reporter: 'Sneha Reddy', location: 'Rajiv Gandhi Park', date: '2024-02-14', description: 'Several benches are broken and playground equipment is unsafe.' },
  { id: 5, title: 'Garbage overflow at main junction', category: 'Sanitation', priority: 'High', status: 'In Progress', reporter: 'Vikram Singh', location: 'Patamata Junction', date: '2024-02-15', description: 'Garbage bins overflowing for 4 days. Foul smell affecting nearby area.' },
];

const INITIAL_FEEDBACK = [
  { id: 1, text: 'The new bus route 42A is very convenient for daily commuters!', category: 'Transport', rating: 5, user: 'Anil Prasad', date: '2024-02-11' },
  { id: 2, text: 'The city park has been well maintained this season. Good work!', category: 'Amenities', rating: 4, user: 'Meera Tandon', date: '2024-02-13' },
  { id: 3, text: 'Water supply timings need to be more consistent in our area.', category: 'Public Services', rating: 2, user: 'Suresh Rao', date: '2024-02-09' },
  { id: 4, text: 'Impressed with the quick response to pothole complaints near my area.', category: 'Infrastructure', rating: 5, user: 'Kavitha Nair', date: '2024-02-16' },
];

const CITY_DATA = {
  name: 'Vijayawada', state: 'Andhra Pradesh', country: 'India',
  population: '10,48,240', area: '61.88 km²', density: '16,942/km²',
  mayor: 'Rayana Bhagyalakshmi', commissioner: 'S. Dilli Rao',
  established: '1888', pincode: '520001', stdCode: '0866',
  overview: 'Vijayawada is a major city and the commercial capital of Andhra Pradesh, situated on the banks of the Krishna River. Known as the "City of Victory", it is a major educational, commercial, and industrial hub of the region.',
  waterCoverage: 95, roadNetwork: 1240, hospitals: 42, schools: 380, parks: 28,
  busRoutes: 47, policeStations: 18, fireStations: 8, wasteManagement: 88,
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);
  const [cityData, setCityData] = useState(CITY_DATA);
  const [services, setServices] = useState([
    { id: 1, name: 'Water Supply', dept: 'VUDA', contact: '0866-2570200', helpline: '1800-345-0066', hours: '24/7', status: 'Active', icon: '💧', category: 'Utilities', desc: 'Municipal water supply, billing, leakage complaints and new connections.' },
    { id: 2, name: 'Electricity', dept: 'APEPDCL', contact: '1912', helpline: '1912', hours: '24/7', status: 'Active', icon: '⚡', category: 'Utilities', desc: 'Power connections, billing queries, outage reports and meter complaints.' },
    { id: 3, name: 'Public Transport', dept: 'APSRTC', contact: '0866-2477422', helpline: '0866-2477422', hours: '5AM–11PM', status: 'Active', icon: '🚌', category: 'Transport', desc: 'City bus routes, pass applications, schedules and route information.' },
    { id: 4, name: 'Hospitals & Health', dept: 'APVVP', contact: '104', helpline: '104', hours: '24/7', status: 'Active', icon: '🏥', category: 'Health', desc: 'Government hospitals, health centers, vaccination drives and blood bank.' },
    { id: 5, name: 'Schools & Education', dept: 'DEO Office', contact: '1800-4253210', helpline: '1800-4253210', hours: '9AM–5PM', status: 'Active', icon: '🏫', category: 'Education', desc: 'Government schools, admissions, scholarships and midday meal programs.' },
    { id: 6, name: 'Parks & Recreation', dept: 'VMC Parks', contact: '0866-2423500', helpline: '0866-2423500', hours: '6AM–8PM', status: 'Active', icon: '🌳', category: 'Amenities', desc: 'Public parks, gardens, sports grounds and community centers.' },
    { id: 7, name: 'Waste Management', dept: 'VMC Sanitation', contact: '0866-2423500', helpline: '1800-599-2345', hours: '6AM–8PM', status: 'Active', icon: '♻️', category: 'Sanitation', desc: 'Garbage collection schedules, bulk waste disposal and composting.' },
    { id: 8, name: 'Fire & Rescue', dept: 'Fire Dept', contact: '101', helpline: '101', hours: '24/7', status: 'Active', icon: '🚒', category: 'Emergency', desc: 'Fire emergency response, rescue operations and hazmat incidents.' },
    { id: 9, name: 'Police Services', dept: 'VCP', contact: '100', helpline: '100', hours: '24/7', status: 'Active', icon: '🚔', category: 'Emergency', desc: 'Law enforcement, FIR filing, lost & found and cybercrime.' },
    { id: 10, name: 'Property Tax', dept: 'VMC Revenue', contact: '0866-2429800', helpline: '0866-2429800', hours: '10AM–5PM', status: 'Active', icon: '🏠', category: 'Revenue', desc: 'Property tax assessment, payment and mutation of records.' },
  ]);

  const login = (email, password, fullName) => {
    const name = fullName.trim();
    const avatar = name.split(' ').map(n => n[0].toUpperCase()).join('').slice(0, 2);
    if (email === 'admin@smartcity.in' && password === 'admin123') {
      const u = { name, role: 'admin', email, avatar };
      setUser(u);
      return 'admin';
    }
    if (email === 'user@smartcity.in' && password === 'user123') {
      const u = { name, role: 'user', email, avatar };
      setUser(u);
      return 'user';
    }
    return null;
  };

  const logout = () => setUser(null);

  const addIssue = (issue) => {
    setIssues(prev => [{
      ...issue,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'Open',
    }, ...prev]);
  };

  const updateIssue = (id, updates) => {
    setIssues(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i));
  };

  const deleteIssue = (id) => {
    setIssues(prev => prev.filter(i => i.id !== id));
  };

  const addFeedback = (fb) => {
    setFeedback(prev => [{ ...fb, id: Date.now(), date: new Date().toISOString().split('T')[0] }, ...prev]);
  };

  const updateService = (id, updates) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const updateCityData = (updates) => {
    setCityData(prev => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      issues, addIssue, updateIssue, deleteIssue,
      feedback, addFeedback,
      cityData, updateCityData,
      services, updateService,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
