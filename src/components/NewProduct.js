import React, { useEffect, useState } from 'react';
import { Form, FormGroup, Input, Label, Card, CardBody, CardHeader, CardFooter, Button, Alert } from 'reactstrap';
import { useDispatch } from 'react-redux';

/*
  Name = Minimum 3 characters, Max 30
  Price = Must be number, must accept decimal, must be greater than 0
  Stock Count = Must be number, greater than 0
  Image = Must be a valid URL
*/
const NewProduct = (props) => {
  const [clock, setClock] = useState(0);
  const [name, setName] = useState();
  // const [buttonVisible, setButtonVisible] = useState(false);
  const [formValidations, setFormValidations] = useState({
    name: {}, price: {}, stock_count: {}, image: {}
  });

  const dispatcher = useDispatch();

  /*
    useEffect() hook: Allows you to take action as a result of React Component events
    - Run custom code on the first time the component loads
    - Run custom code on every render of the component
    - Run custom code on specific renders of the component

    args:
      1. Callback function (custom code)
      2. Dependencies (optional)
        [] = First render
        null/undefined = Every render
        [x, y, z] = Render only when x, y, or z change
  */
  // useEffect(() => {
  //   setInterval(() => {
  //     setClock((prevClock) => prevClock + 1);
  //   }, 1000);

  //   // Make API call
  //   // Go fetch data
  // }, []);

  // useEffect(() => {
  //   // Run regex validations only when name is updated
  //   let regex = /^[A-Za-z]{3,30}$/;
    
  //   if (regex.test(name)) {

  //   }
  // }, [name]) // when these listed dependences change


  /*
    {
      name: {
        value: '',
        valid: true
      },
      price: false
      stock_count: true
      image: true
    }
  */

  const REGEX = {
    name: /^[A-Za-z]{3,30}$/,
    price: /^[0-9]+\.[0-9]{2}$/,
    stock_count: /\d+/,
    image: /(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/
  }

  const handleInput = (event) => {
    if (REGEX[event.target.name].test(event.target.value)) {
      const newValidations = { ...formValidations, [event.target.name]: { value: event.target.value, valid: true } };
      setFormValidations(newValidations)
    } else {
      console.warn('Name does not meet requirements');
      const newValidations = {...formValidations, [event.target.name]: { value: event.target.value, valid: false }};
      setFormValidations(newValidations);
    }
  }

  console.log('formValidations', formValidations);

  // returns true/false
  const enableButton = () => {
    // Check if every input field is valid
    const valid = formValidations.name.valid && formValidations.stock_count.valid
                  && formValidations.price.valid && formValidations.image.valid

    return valid;
  }

  const submitProduct = () => {
    const product = {
      title: formValidations.name.value,
      image: formValidations.image.value,
      price: formValidations.price.value,
      inventoryCount: formValidations.stock_count.value
    }

    const action = {
      type: 'ADD_PRODUCT',
      newProduct: product
    }

    // Add the new product into our DB
    fetch('http://localhost:3002/products', {
      method: 'POST',
      body: JSON.stringify(product), // turn JS object into JSON
      headers: {
        'Content-Type': 'application/json' // json-server is expecting JSON data in the request
      }
    })
      .then(() => {
        dispatcher(action); // only save into redux is fetch is successful
      })
      .catch(() => {})
  }

  return (
    <Card className="mb-5">
      <Form>
      <CardHeader>
        Adding New Product
        <p>{clock}</p>
        {enableButton() && <Alert type="success">Form is valid!</Alert>}
      </CardHeader>
      <CardBody>
        <FormGroup>
          <Label>Name</Label>
          <Input name="name" onChange={handleInput} />
        </FormGroup>
        <FormGroup>
          <Label>Price</Label>
          <Input name="price" type="number" onChange={handleInput} />
        </FormGroup>
        <FormGroup>
          <Label>Stock Count</Label>
          <Input name="stock_count" type="number" onChange={handleInput} />
        </FormGroup>
        <FormGroup>
          <Label>Image</Label>
          <Input name="image" placeholder="Enter URL of image" onChange={handleInput} />
        </FormGroup>
      </CardBody>
      <CardFooter>
        <Button onClick={submitProduct} disabled={!enableButton()} color="success">Create</Button>
      </CardFooter>
      </Form>
    </Card>
  )
}

export default NewProduct;