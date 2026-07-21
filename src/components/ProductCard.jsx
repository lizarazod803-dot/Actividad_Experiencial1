import { Card, Button } from 'react-bootstrap';

export default function ProductCard({ image, title, description, price }) {
  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Img variant="top" src={image} style={{ height: '200px', objectFit: 'cover' }} />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="text-danger fw-bold">{title}</Card.Title>
        <Card.Text className="text-muted small">{description}</Card.Text>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="fw-bold fs-5 text-dark">{price}</span>
          <Button variant="outline-danger" size="sm">Ver detalle</Button>
        </div>
      </Card.Body>
    </Card>
  );
}