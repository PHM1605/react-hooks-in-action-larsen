import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App';

// Example App that uses "useEffect" every render
import SayHello from './components/SayHello'
// Example App that uses "useEffect" only ONCE and display Window Size
import WindowSizeOnce from './components/WindowSizeOnce'
// Example App that "useEffect" runs when "user" variable changes
import UserStorage from './components/UserStorage';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <App />
    {/* <SayHello /> */}
    {/* <WindowSizeOnce /> */}
    {/* <UserStorage /> */}
  </>
);

