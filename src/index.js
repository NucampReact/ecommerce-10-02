import React from 'react'; // Importing the React object from the react library in node_modules
import ReactDOM from 'react-dom/client';
import './index.css'; // Import entire contents of a file
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home'; // import from a local JS file
import Navigation from './components/Navigation';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import { Provider } from 'react-redux';
import Store from './redux/Store';

// Setting up the React Root Element
const root = ReactDOM.createRoot(document.getElementById('main'));
root.render(
  <div>
    <Provider store={Store}>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:productName" element={<ProductDetails />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </div>
);