import React from 'react';
import { Alert, Button, Container } from 'react-bootstrap';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.error('ErrorBoundary', error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container className="py-5">
          <Alert variant="danger">
            <Alert.Heading>Something went wrong</Alert.Heading>
            <p>
              The app hit an unexpected error. You can reload the page to try again.
            </p>
            <Button variant="outline-danger" type="button" onClick={this.handleReload}>
              Reload
            </Button>
          </Alert>
        </Container>
      );
    }
    return this.props.children;
  }
}
