import logo from './logo.svg';
import './App.css';
import { Card, CardHeader, CardBody } from 'reactstrap';
import Blaziken from './images/blaziken.jpg';
import Charizard from './images/charzard.jpg';
import Eevee from './images/eevee.jpg';

const products = [
  {
    title: 'Charizard',
    image: Charizard,
    description: 'The best card in Pokemon',
    price: 400
  },
  {
    title: 'Eevee',
    image: Eevee,
    description: 'Cool card, you must have it',
    price: 40
  },
  {
    title: 'Blaziken',
    image: Blaziken,
    description: 'Hard to pronounce card, but cool',
    price: 2000
  },
]

// React Component - Function
// Returns JSX (JavaScript XML)
/*
  <tag foo="bar">
    <animals>
      <giraffe color="yellow" height="40"></giraffe>
    </animals>
  </tag>


  React translates the JSX into HTML
  1. Takes XML into JS
    React.createElement(
      'div',
      {
        className: 'App'
      }
    )
    ...
    Reacts create an entire JS-HTML structure
  2. JS into HTML
    Injects the HTML into the document
*/
function Home() {
  return (
    <div className="App" id="some-id" data-test="test">
      <Card>
        <CardHeader tag="h1">Welcome to our Trading Card Shop</CardHeader>
        <CardBody>
          Starting shopping our card collection today
          <Title color="red" size={3} func={() => {}} fontSize="20px" message="Look at our Pokemon Collection" /> { /* Make this title red and 20px font-size */}
        </CardBody>
      </Card>
      {products.map(product => {
        return (
          <FeaturedProduct
            key={product.title}
            title={product.title}
            image={product.image}
            description={product.description}
            price={product.price}
            />
        )
      })}
    </div>
  );
}

function Title(props) {
  // Customize: color, font-size, message
  return (
    <h1 style={{ color: props.color, fontSize: props.fontSize }}>{props.message}</h1>
  )
}

function FeaturedProduct(props) {
  return (
    <Card>
      <CardHeader tag="h2">{props.title}</CardHeader>
      <CardBody>
        <img src={props.image} width="50" />
        <p>{props.description}</p>
        <h5>${props.price}</h5>
      </CardBody>
    </Card>
  )
}

export default Home;
