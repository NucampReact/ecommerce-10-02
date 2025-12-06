import React, { useEffect, useState } from 'react';
import { Form, FormGroup, Input, Label, Card, CardBody, CardHeader, CardFooter, Button, Alert } from 'reactstrap';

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
  useEffect(() => {
    setInterval(() => {
      setClock((prevClock) => prevClock + 1);
    }, 1000);

    // Make API call
    // Go fetch data
  }, []);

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

  const handleName = (event) => {
    // setName(event.target.value)
    let value = event.target.value;
    let regex = /^[A-Za-z]{3,30}$/;
    
    if (regex.test(value)) {
      console.log('Name passes validation rules');
      // Update the formValidations object
      const newValidations = {...formValidations, name: { value: value, valid: true } };
      setFormValidations(newValidations);
    } else {
      console.warn('Name does not meet requirements');
      const newValidations = {...formValidations, name: { value: value, valid: false }};
      setFormValidations(newValidations);
    }
  }

  const handlePrice = (event) => {
    let value = event.target.value;
    let regex = /^[0-9]+\.[0-9]{2}$/;

    if (regex.test(value) && parseFloat(value) > 0) {
      const newValidations = {...formValidations, price: { value: value, valid: true }};
      setFormValidations(newValidations);
    } else {
      const newValidations = {...formValidations, price: { value: value, valid: false }};
      setFormValidations(newValidations);
    }
  }

  const handleStockCount = (event) => {
    let value = event.target.value;
    let regex = /\d+/;

    if (regex.test(value) && parseFloat(value) > 0) {
      const newValidations = {...formValidations, stock_count: { value: value, valid: true }};
      setFormValidations(newValidations);
    } else {
      const newValidations = {...formValidations, stock_count: { value: value, valid: false }};
      setFormValidations(newValidations);
    }
  }

  const handleImage = (event) => {
    let value = event.target.value;
    let regex = /(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/;

    if (regex.test(value)) {
      const newValidations = {...formValidations, image: { value: value, valid: true }};
      setFormValidations(newValidations);
    } else {
      const newValidations = {...formValidations, image: { value: value, valid: false }};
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

    props.onSubmit(product);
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
          <Input onChange={handleName} />
        </FormGroup>
        <FormGroup>
          <Label>Price</Label>
          <Input type="number" onChange={handlePrice} />
        </FormGroup>
        <FormGroup>
          <Label>Stock Count</Label>
          <Input type="number" onChange={handleStockCount} />
        </FormGroup>
        <FormGroup>
          <Label>Image</Label>
          <Input placeholder="Enter URL of image" onChange={handleImage} />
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