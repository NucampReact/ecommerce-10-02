import React, { useState } from 'react';
import Products from '../components/Products';
import Blaziken from '../images/blaziken.jpg';
import Charizard from '../images/charzard.jpg';
import Eevee from '../images/eevee.jpg';
import NewProduct from '../components/NewProduct';

const defaultProducts = [
  {
    title: 'Charizard',
    image: Charizard,
    description: 'The best card in Pokemon',
    price: 400,
    inventoryCount: 3
  },
  {
    title: 'Eevee',
    image: Eevee,
    description: 'Cool card, you must have it',
    price: 40,
    inventoryCount: 10
  },
  {
    title: 'Blaziken',
    image: Blaziken,
    description: 'Hard to pronounce card, but cool',
    price: 2000,
    inventoryCount: 2
  },
]

function Shop() {
  const [products, setProducts] = useState(defaultProducts)

  const addProduct = (newProduct) => {
    // Update the products array
    const newProducts = [newProduct, ...products]
    setProducts(newProducts);
  }

  return (
    <>
      <NewProduct onSubmit={addProduct} />
      <Products products={products} />
    </>
  )
}

export default Shop;