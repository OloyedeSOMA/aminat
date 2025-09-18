
import Card from 'react-bootstrap/Card';
import PersonalVideoOutlinedIcon from '@mui/icons-material/PersonalVideoOutlined';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';
import SignalCellularAltOutlinedIcon from '@mui/icons-material/SignalCellularAltOutlined';
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import { Element } from 'react-scroll';


const features = [
  {
    icon: <PersonalVideoOutlinedIcon/>,
    title: "Microsoft Office Suite",
    description: "Proficient in Excel, Word, PowerPoint for data analysis, documentation, and presentations",
    
  },
  {
    icon: <AssignmentTurnedInOutlinedIcon/>,
    title: "CRM & Data Entry Tools",
    description: "Experience with customer relationship management systems and data entry applications",
    
  },
  {
    icon: <SignalCellularAltOutlinedIcon/>,
    title: "JGIS & LMS Tools",
    description: "Basic knowledge of Turnquest GIS and Learning Management Systems for insurance applications",
    
  },
  {
    icon: <HeadphonesOutlinedIcon/>,
    title: "Social Media & Content Creation",
    description: "Creating and managing digital content across various social media platforms",
    
  },
];

const DigitalSection = () => {
  return (
    <>
        <Element name="skill" className='d-flex flex-wrap justify-content-around align-items-center mt-5'>
        {features.map((item)=>{
          return(
            <>
              <Card style={{ width: '300px',height:"200px", backgroundColor: "#fff"}} className="mb-2 border-0 shadow-lg"text={"dark"}>
                <Card.Header className='bg-white border-0' style={{color:"#1E40AF"}}>{item.icon}</Card.Header>
                <Card.Body  className='bg-white border-0'> 
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text>{item.description}</Card.Text>
                  
                </Card.Body>
              </Card>
            </>
            
          );
        })}

        
    </Element>
    </>
  )
}

export default DigitalSection


