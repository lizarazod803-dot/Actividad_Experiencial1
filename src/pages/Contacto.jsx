import { Container, Form, Button } from 'react-bootstrap';

export default function Contacto() {
  return (
    <Container className="py-5" style={{ maxWidth: '600px' }}>
      <h1 className="fw-bold text-dark mb-4">Contacto</h1>
      <Form>
        <Form.Group className="mb-3" controlId="formName">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" placeholder="Tu nombre" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control type="email" placeholder="correo@ejemplo.com" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formMessage">
          <Form.Label>Mensaje o consulta</Form.Label>
          <Form.Control as="textarea" rows={4} placeholder="Escribe tu mensaje..." />
        </Form.Group>
        <Button variant="danger" type="submit">
          Enviar Mensaje
        </Button>
      </Form>
    </Container>
  );
}