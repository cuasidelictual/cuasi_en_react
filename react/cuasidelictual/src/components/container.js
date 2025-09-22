import LoginForm from './loginForm';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row'; 
import Col from 'react-bootstrap/Col'; 

function AppContainer() {

    return (
        <Container className="my-5">
            <Row className="h-100 justify-content-center align-items-center">
                <Col>
                    <div className="p-3 bg-light rounded text-center">
                        <LoginForm />
                    </div>
                </Col>
            </Row>
            
        </Container>
    )
}

export default AppContainer; 