// src/App.js
import React from 'react';
import './App.css';
import UserCard from './UserCard';

function App() {
  const users = [
    { id: 1, name: "Aarav Sharma", profession: "Full Stack Dev", location: "Bangalore", role: "dev" },
    { id: 2, name: "Priya Iyer", profession: "UI/UX Designer", location: "Chennai", role: "design" },
    { id: 3, name: "Rohan Verma", profession: "Data Scientist", location: "Mumbai", role: "data" },
    { id: 4, name: "Ananya Gupta", profession: "Product Manager", location: "Gurgaon", role: "manager" },
    { id: 5, name: "Vikram Singh", profession: "DevOps Engineer", location: "Hyderabad", role: "dev" },
    { id: 6, name: "Sneha Reddy", profession: "Mobile Dev", location: "Bangalore", role: "dev" },
    { id: 7, name: "Arjun Mehta", profession: "Blockchain Dev", location: "Pune", role: "dev" },
    { id: 8, name: "Kavya Nair", profession: "Content Creator", location: "Kochi", role: "creative" },
    { id: 9, name: "Manish Patel", profession: "Cyber Security", location: "Ahmedabad", role: "security" },
    { id: 10, name: "Zara Khan", profession: "AI Researcher", location: "Delhi", role: "data" },
    { id: 11, name: "Ishaan Malhotra", profession: "Game Developer", location: "Noida", role: "creative" },
    { id: 12, name: "Diya Chatterjee", profession: "Marketing Lead", location: "Kolkata", role: "manager" }
  ];

  return (
    <div className="app-container">
      <h1 className="title">🚀 Indian Tech Talent Directory</h1>
      <div className="grid-container">
        {users.map((user, index) => (
          <UserCard 
            key={index}
            name={user.name}
            profession={user.profession}
            location={user.location}
            role={user.role}
          />
        ))}
      </div>
    </div>
  );
}

export default App;