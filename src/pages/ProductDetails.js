import React, { use } from 'react';
import { useParams } from 'react-router-dom';

function ProductDetails() {
  const params = useParams();

  console.log('params are', params);
  
  return (
    <p>Viewing details of a product: {params.productName}</p>
  )
}

export default ProductDetails;