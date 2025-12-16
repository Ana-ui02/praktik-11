import React from 'react';
import useToggle from '../hooks/useToggle';

function ToggleDemo() {
  const modal = useToggle(false);
  const darkMode = useToggle(false);
  const featureFlag = useToggle(true);

  return (
    <div className={`toggle-demo ${darkMode.value ? 'dark-mode' : ''}`}>
      {/* MODAL */}
      <div className="toggle-group">
        <h3>Modal Control</h3>
        <button onClick={modal.toggle}>
          {modal.value ? 'Close Modal' : 'Open Modal'}
        </button>
        <p>Modal is: <strong>{modal.value ? 'OPEN' : 'CLOSED'}</strong></p>
      </div>

      {/* DARK MODE */}
      <div className="toggle-group">
        <h3>Dark Mode</h3>
        <button onClick={darkMode.toggle}>Toggle Dark Mode</button>
        <p>Dark mode is: <strong>{darkMode.value ? 'ON' : 'OFF'}</strong></p>
      </div>

      {/* FEATURE FLAG */}
      <div className="toggle-group">
        <h3>Feature Flag</h3>
        <button onClick={featureFlag.toggle}>Toggle Feature</button>
        <p>Feature is: <strong>{featureFlag.value ? 'ENABLED' : 'DISABLED'}</strong></p>
      </div>

      <p className="demo-note">
        &#9989; Simple boolean state management reusable across components
      </p>
    </div>
  );
}

export default ToggleDemo;
