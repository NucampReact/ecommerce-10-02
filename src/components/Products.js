import React, { useState } from 'react';
import { Card, CardHeader, CardBody, CardFooter, Button } from 'reactstrap';
import NewProduct from './NewProduct';

/*
  Hooks: A way to communicate to some other framework/code
    useState() // Sets up state management

    useState() returns an array of 2 elements:
      1. variable that points to the data
      2. function that updates the data

    State is immutable
      Pass by reference: In JS, arrays & objects are all by reference
      Pass by value: Strings, numbers

      Value example:
      let a = 1;
      let b = a;
      b = 3; // a = 1

      Reference Example:
      let obj = {a: 1};
      let obj2 = obj;
      obj2.a = 2; // obj.a = 2
*/

function Products(props) {
  const [ totalCount, setTotalCount ] = useState(0);
  const [ cart, setCart ] = useState([]);
  // const [  ] = useState();

  const addToCart = (product) => {
    console.log('product being added', product);
    
    setTotalCount(totalCount + 1) // Forces React to re-render the component

    let newCart = [ ...cart, product ]; // Rest syntax (spread operator)
    setCart(newCart); // Add the product to cart
  }

  const featuredProduct = (product) => {
    const totalProductsInCart = cart.filter(function(item) {
      return item.title === product.title;
    });

    const numOfProductsInCart = totalProductsInCart.length;

    console.log(`num of ${product.title} in cart: ${numOfProductsInCart}`);

    const disableButton = numOfProductsInCart === product.inventoryCount;
    
    return (
      <Card key={product.title}>
        <CardHeader tag="h2">{product.title}</CardHeader>
        <CardBody>
          <img src={product.image} width="50" />
          <p>{product.description}</p>
          <h5>${product.price}</h5>
          <h6>Total in stock: {product.inventoryCount}</h6>
        </CardBody>
        <CardFooter>
          <Button disabled={disableButton} onClick={() => addToCart(product)} color="primary">Add to Cart</Button>
        </CardFooter>
      </Card>
    )
  }

  const showCart = () => {
    return cart.map(item => {
      return (
        <div>
          <p>Product Name: {item.title}</p>
          <p>Product Price: {item.price}</p>
        </div>
      )
    })
  }

  return (
    <div>
      <Card>
        <CardHeader>Product List</CardHeader>
        <CardBody>
          <h4>Total Items In Cart: {totalCount}</h4>
          <h5>Cart:</h5>
          {showCart()}
          {props.products.map(product =>
            featuredProduct(product)
          )}
        </CardBody>
      </Card>
    </div>
  )
}

/*
  <Products /> = Products(); // return JSX (Snapshot 1)
  Updating total Count...
   This needs to happen, but it doesn't: Products(); (AKA. Re-render)
*/

// function sayName() {
//   console.log('My name is Tim');
// }

// sayName(); // My name is Nas -- Snapshot 1
// sayName(); // My name is Mary -- Snapshot 2
// sayName(); // My name is Tim -- Snapshot 3


export default Products;