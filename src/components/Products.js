import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardBody, CardFooter, Button } from 'reactstrap';
import { useDispatch, useSelector } from 'react-redux';
import { selectCart, selectProducts } from '../redux/Selectors';
import { useNavigate } from 'react-router-dom';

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

function Products() {
  const dispatcher = useDispatch();
  const navigator = useNavigate();

  // Go fetch the products from our API
  // Then save the products into Redux
  useEffect(() => {
    // Make API call
    fetch('http://localhost:3002/products')
      .then((response) => {
        return response.json(); // promise in itself
      }) // handle fulfillment of a promise
      .then((products) => {
        console.log('products are', products);
        // save the data into redux
        let action = {
          type: 'SAVE_PRODUCTS',
          products: products
        }

        dispatcher(action);
      })
      .catch(() => {}) // handle rejection of a promise
  }, []) // on initial render

  const products = useSelector(selectProducts);
  const cart = useSelector(selectCart);

  const addToCart = (product) => {
    // send action to redux store
    let action = {
      type: 'ADD_TO_CART',
      addedProduct: product
    }

    dispatcher(action);
  }

  const featuredProduct = (product) => {
    // const disableButton = false;
    const totalProductsInCart = cart.filter(function(item) {
      return item.title === product.title;
    });

    const numOfProductsInCart = totalProductsInCart.length;

    console.log(`num of ${product.title} in cart: ${numOfProductsInCart}`);

    const disableButton = numOfProductsInCart === parseInt(product.inventoryCount);
    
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
          <Button color="warning" onClick={() => navigator(`/shop/${product.id}`)}>View Details</Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <div>
      <Card>
        <CardHeader>Product List</CardHeader>
        <CardBody>
          {products.map(product =>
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