
import { useState } from 'react';
import axios from 'axios'; 
import { Container, Row, Col, Card, Form, Button, FloatingLabel} from 'react-bootstrap';


export default function LoginForm(){

const [password, setPassword] = useState(''); 
const [email, setEmail] = useState('');
// Agregamos ésto para trackear errores
const [error, setError] = useState(''); 

const handleSubmit = async (event) => {
    event.preventDefault(); 
    setError('')

    console.log('email: ', email); 
    console.log('password: ',password); 
    try{
        const response = await axios.post('http://localhost:8080/signin', {
            email, 
            password
        }); 
    const token = response.data.token; 
    localStorage.setItem('authToken', token); 
    } catch (err) {
        if(err.response){
            setError('Che las credenciales no sirven')
        } else if (err.request) {
            setError('Está todo mal en el server')
        } else {
            setError('Fijate que pasó algo en el derpa de Nisman')
        }
    }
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
                        label="Email"
                        className="mb-3"                        
                    >
                        <Form.Control 
                            type="text" 
                            placeholder="email"
                            value = {email} 
                            onChange={(e) => setEmail(e.target.value) }                            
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


