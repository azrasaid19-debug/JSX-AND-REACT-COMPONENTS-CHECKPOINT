import { Card, Container } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Mayra";

function App() {
  return (
    <Container
      fluid
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #fbc2eb, #a6c1ee)",
        paddingTop: "60px",
      }}
    >
      <Card
        style={{
          width: "24rem",
          margin: "auto",
          padding: "20px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          border: "none",
        }}
      >
        <Card.Body style={{ textAlign: "center" }}>
          {firstName && <Image />}
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <h2
        style={{
          textAlign: "center",
          marginTop: "30px",
          color: "white",
          fontWeight: "600",
        }}
      >
        {firstName ? `Hello, ${firstName}! ✨` : "Hello, there!"}
      </h2>
    </Container>
  );
}

export default App;
