import { Card, CardHeader, CardBody } from 'reactstrap';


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
    </div>
  );
}

function Title(props) {
  // Customize: color, font-size, message
  return (
    <h1 style={{ color: props.color, fontSize: props.fontSize }}>{props.message}</h1>
  )
}

export default Home;
