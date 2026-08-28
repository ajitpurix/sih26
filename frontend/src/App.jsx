import React, { useState } from 'react';
import RailwayCorridorGraphic from './components/RailwayCorridorGraphic';
import LoginForm from './components/LoginForm';

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState('Engineering');

  return (
    <div className="login-page-container">
      <div className="viewport-wrapper">
        {/* Left Side: Indian Railway corridor graphic & branding */}
        <RailwayCorridorGraphic
          selectedDepartment={selectedDepartment}
        />

        {/* Right Side: Clean white login card */}
        <LoginForm
          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}
        />
      </div>
    </div>
  );
}
