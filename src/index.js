import React from 'react';
import ReactDOM from 'react-dom/client';

// Example App illustrate passing state from parent ("Color") to children ("ColorPicker", "ColorChoiceText", "ColorSample")
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <App />
  </>
);

