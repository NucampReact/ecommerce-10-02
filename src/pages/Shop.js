import React, { useState } from 'react';
import Products from '../components/Products';
import NewProduct from '../components/NewProduct';

function Shop() {
  return (
    <>
      <NewProduct />
      <Products />
    </>
  )
}

export default Shop;