import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { InputGroup, Input, Button, Card, CardHeader, CardBody, CardFooter, Spinner, Alert } from 'reactstrap';

function ProductDetails() {
  const params = useParams();
  const [ product, setProduct ] = useState();
  const [ message, setMessage ] = useState();
  const [ price, setPrice ] = useState();
  const productId = params.productId;

  // lookup all the information bout the product using the ID
  useEffect(() => {
    fetch(`http://localhost:3002/products/${productId}`)
      .then((response) => {
        if (!response.ok) throw Error();

        return response.json();
      })
      .then(data => {
        console.log('data', data);
        
        setProduct(data);
      })
      .catch(() => {
        setProduct({});
        setMessage('Product doesnt exist')
      })
  }, []);

  const deleteProduct = () => {
    fetch(`http://localhost:3002/products/${product.id}`, { method: 'DELETE' })
      .then(() => {
        setMessage('Product deleted successfully');
      })
      .catch(() => {
        setMessage('Unable to delete product')
      })
  }

  const handlePrice = (event) => {
    setPrice(event.target.value);
  }

  const updatePrice = () => {
    fetch(`http://localhost:3002/products/${product.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        ...product,
        price: price
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    })
      .then((response) => {
        return response.json();
      })
      .then(data => {
        setProduct(data);
      })
  }

  if (!product) return <Spinner />;
  
  return (
    <Card key={product.title}>
      <CardHeader tag="h2">
        {product.title}
        { message && <Alert color="success">{message}</Alert> }
      </CardHeader>
      <CardBody>
        <img src={product.image} width="50" />
        <p>{product.description}</p>
        <h5>${product.price}</h5>
        <h6>Total in stock: {product.inventoryCount}</h6>
      </CardBody>
      <CardFooter>
        <InputGroup>
          <Input onChange={handlePrice} />
          <Button onClick={updatePrice}>
            Update Price
          </Button>
        </InputGroup>
        <Button color="danger" onClick={deleteProduct}>Delete</Button>
      </CardFooter>
    </Card>
  )
}

export default ProductDetails;