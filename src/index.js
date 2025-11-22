import React from 'react'; // Importing the React object from the react library in node_modules
import ReactDOM from 'react-dom/client';
import './index.css'; // Import entire contents of a file
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './Home'; // import from a local JS file

// Setting up the React Root Element
const root = ReactDOM.createRoot(document.getElementById('main'));
root.render(
  <Home /> // NOT HTML, it's JSX (JavaScript XML)
  // <App /> = Rendering the component, App()
);