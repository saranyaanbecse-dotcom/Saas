import React, { useState } from 'react';
import './SettingsEditor.css'; // Optional: for basic styling

const SettingsEditor = () => {
  // 1. State Management (useState)
  const [settingsData, setSettingsData] = useState({
    username: 'initialUser',
    notificationFrequency: 'weekly',
    isTwoFactorEnabled: true,
    themePreference: 'light',
  });

  // State for immediate feedback/success message
  const [isSaved, setIsSaved] = useState(false);

  // 2. Universal handleChange
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    // Determine the correct value based on the input type
    const newValue = type === 'checkbox' || type === 'radio' ? checked : value;

    setSettingsData((prevData) => ({
      ...prevData,
      [name]: newValue,
    }));
  };

  // 3. Form Submission
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent default browser form submission
    console.log('Settings Saved:', settingsData);

    // Show success message temporarily
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  return (
    <div className="settings-container">
      <h1>Application Settings Editor</h1>
      
      {/* Conditionally render success message */}
      {isSaved && <div className="success-message">Settings saved successfully!</div>}

      <form onSubmit={handleSubmit}>
        {/* Text Input for username */}
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={settingsData.username}
            onChange={handleChange}
          />
        </div>

        {/* Select Dropdown for notificationFrequency */}
        <div className="form-group">
          <label htmlFor="notificationFrequency">Notification Frequency:</label>
          <select
            id="notificationFrequency"
            name="notificationFrequency"
            value={settingsData.notificationFrequency}
            onChange={handleChange}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="never">Never</option>
          </select>
        </div>

        {/* Checkbox for isTwoFactorEnabled */}
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="isTwoFactorEnabled"
              checked={settingsData.isTwoFactorEnabled}
              onChange={handleChange}
            />
            Enable Two-Factor Authentication
          </label>
        </div>

        {/* Radio Buttons for themePreference */}
        <div className="form-group">
          <label>Theme Preference:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="themePreference" // Same name for both radios
                value="light"
                checked={settingsData.themePreference === 'light'}
                onChange={handleChange}
              />
              Light
            </label>
            <label>
              <input
                type="radio"
                name="themePreference" // Same name for both radios
                value="dark"
                checked={settingsData.themePreference === 'dark'}
                onChange={handleChange}
              />
              Dark
            </label>
          </div>
        </div>

        <button type="submit">Save Settings</button>
      </form>
    </div>
  );
};

export default SettingsEditor;
