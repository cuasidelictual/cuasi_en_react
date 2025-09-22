
import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, FloatingLabel} from 'react-bootstrap';


export default function LoginForm(){

const [password, setPassword] = useState(''); 
const [username, setUsername] = useState('');

const handleSubmit = (event) => {
    event.preventDefault(); 
    console.log('username: ', username); 
    console.log('password: ',password); 
}


    return (
        <Container className="mt-5">
        <Row className="justify-content-center">
            <Col md={6} lg={4}>
            <Card className="shadow-sm">
                <Card.Body className="p-4">
                <h2 className="card-title text-center mb-4 fw-bold">Cuasidelictual</h2>
                <Form>
                   <>
                    <FloatingLabel
                        controlId="floatingInput"
                        label="Username"
                        className="mb-3"                        
                    >
                        <Form.Control 
                            type="text" 
                            placeholder="username"
                            value = {username} 
                            onChange={(e) => setUsername(e.target.value) }                            
                        />
                    </FloatingLabel>
                    <FloatingLabel controlId="floatingPassword" label="Password">
                        <Form.Control 
                            type="password" 
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}                                                      
                        />
                    </FloatingLabel>
                    <div className='mt-3' >
                        <Button 
                        variant="primary" 
                        type="submit"
                        onClick={handleSubmit}  
                        >
                            C'mon In
                        </Button>
                    </div>
                    </>
                </Form>
                </Card.Body>
            </Card>
            </Col>
        </Row>
        </Container>
  );
};


