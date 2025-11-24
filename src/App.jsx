import React from "react";
import { Navbar, Container, Card } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#home">My First React App</Navbar.Brand>
          </Container>
        </Navbar>

        <h1 className="mt-4 text-center">Welcome to React + Bootstrap</h1>

        <Container className="d-flex gap-3 mt-4">
          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card 1</Card.Title>
              <Card.Text>This is the first card.</Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card 2</Card.Title>
              <Card.Text>This is the second card.</Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card 3</Card.Title>
              <Card.Text>This is the third card.</Card.Text>
            </Card.Body>
          </Card>
        </Container>
      </div>
    </>
  );
}

export default App;

