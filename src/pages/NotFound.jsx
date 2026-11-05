import React from 'react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="py-20 md:py-32">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Error 404"
          title="Page Not Found"
          description="The page you are looking for does not exist or may have been moved."
        />
        <div className="mt-8">
          <Button to="/" variant="primary">
            Return to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}