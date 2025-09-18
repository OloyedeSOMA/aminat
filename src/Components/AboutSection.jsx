import { Container, Row, Col, Card } from "react-bootstrap";
//import { FaClipboardList, FaUserShield, FaUsers, FaLinkedin } from "react-icons/fa";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import { Element } from "react-scroll";
import portfolio from "../assets/portfolio_img.jpg"
export default function AboutSection() {
  return (
    <Element name="about" className="py-5" id="about" style={{backgroundColor:"#FFFFFF"}}>
      <Container>
        <h2 className="text-center mb-5 fw-bold">About Me</h2>
        <Row className="align-items-center">
          {/* Profile Image & Name */}
          <Col md={4} className="text-center mb-4 mb-md-0">
            <img
              src={portfolio}
              alt="Profile"
              className="rounded-circle img-fluid"
              style={{ width: "220px", height: "220px", objectFit: "cover" }}
            />
            <h5 className="mt-3 fw-bold">Oloyede Omoshalewa Aminat</h5>
            <p className="text-muted">Insurance Professional</p>
            <a
              href="https://www.linkedin.com/in/aminat-oloyede"
              target="_blank"
              rel="noopener noreferrer"
              className="text-decoration-none"
            >
              <LinkedInIcon size={24} color="#0A66C2" />
            </a>
          </Col>

          {/* About Text */}
          <Col md={8}>
            <p>
              I am a motivated and detail-oriented insurance professional with a strong foundation in
              analysis, communication, and organizational efficiency. With experience in both benefits
              and claims processing and underwriting, I specialize in evaluating risks, determining
              policy compliance, and ensuring accurate disbursements.
            </p>
            <p>
              I'm eager to contribute to a dynamic organization by delivering value through innovation,
              diligence, and a commitment to continuous learning and professional growth. I adapt quickly
              and work effectively in team-driven environments.
            </p>
          </Col>
        </Row>

        {/* Skills / Highlights */}
        <Row className="mt-5">
          <Col md={4} className="mb-4">
            <Card className="shadow-sm border-0 text-center h-100">
              <Card.Body>
                <ArticleOutlinedIcon size={28} className="mb-3 text-primary" />
                <h6 className="fw-bold">Claims Processing</h6>
                <p className="text-muted small">
                  Thorough evaluation of insurance claims and policy compliance
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="shadow-sm border-0 text-center h-100">
              <Card.Body>
                <WorkspacePremiumOutlinedIcon size={28} className="mb-3 text-primary" />
                <h6 className="fw-bold">Risk Assessment</h6>
                <p className="text-muted small">
                  Analytical evaluation of corporate client applications
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="shadow-sm border-0 text-center h-100">
              <Card.Body>
                <PeopleAltOutlinedIcon size={28} className="mb-3 text-primary" />
                <h6 className="fw-bold">Team Leadership</h6>
                <p className="text-muted small">
                  Experience managing frontline staff and operations
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Element>
  );
}
