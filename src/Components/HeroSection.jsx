import { Container, Row, Col, Button} from 'react-bootstrap';

const HeroSection = () => {
  return (
    <>
        <Container fluid gap={3} style={{maxWidth:"100%", height:"auto", textAlign:"center"}} >
            <Row  className="p-0 m-auto p-md-5 align-items-center w-full">
                <Col>
                    <div style={{color:"white"}}>
                        <h1 style={{fontSize:"50px", fontWeight:"bold"}}>Oloyede Aminat</h1>
                        <p style={{color:"#86CEFE"}}>Benefits & Claims Officer | Insurance Professional</p>
                        <p>Motivated and detail-oriented insurance professional with experience in claims processing, underwriting, and team leadership. Dedicated to delivering excellent service and operational efficiency.</p>
                        
                        
                    </div>
                </Col>
                
            </Row>
              
        </Container>
    </>
  )
}

export default HeroSection