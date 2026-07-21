import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';


export default function Inicio() {
  
  const productosDestacados = [
    {
      id: 1,
      title: 'Almojábana Tradicional',
      description: 'Fresca, calientita y con el punto exacto de queso campesino.',
      price: '$3.500',
      image: 'public/almojabana.jpg'
    },
    {
      id: 2,
      title: 'Pandebono Valluno',
      description: 'Suave por dentro, crujiente por fuera y horneado al instante.',
      price: '$3.000',
      image: 'public/pandebono.jpg'
    },
    {
      id: 3,
      title: 'Chocolate Caliente',
      description: 'La compañía perfecta para tus amasijos tradicionales.',
      price: '$4.500',
      image: 'public/chocolate.png'
    }
  ];

  return (
    <div>
      <HeroSection />
      <Container className="py-5" id="productos">
        <h2 className="fw-bold text-dark mb-4 border-bottom pb-2">Destacados de la casa</h2>
        <Row className="g-4">
          {productosDestacados.map((item) => (
            <Col key={item.id} md={4}>
              <ProductCard 
                image={item.image}
                title={item.title}
                description={item.description}
                price={item.price}
              />
            </Col>
          ))}
        </Row>
      </Container>

      <div className="bg-warning bg-opacity-10 py-5 mt-4">
        <Container className="text-center">
          <h3 className="fw-bold text-dark">Pedidos personalizados para eventos</h3>
          <p className="text-muted mt-2 mx-auto" style={{ maxWidth: '600px' }}>
            Lleva el sabor tradicional de Hornitos a tus reuniones familiares o corporativas. Contáctanos con anticipación para asegurar frescura absoluta.
          </p>
        </Container>
      </div>
    </div>
  );
}