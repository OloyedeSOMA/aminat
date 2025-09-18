import ImportContactsOutlinedIcon from '@mui/icons-material/ImportContactsOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
const educationData = [
  {
    icon: <SchoolOutlinedIcon color="primary"/>,
    degree: "Bachelor of Science (B.Sc.) in Insurance",
    school: "University of Lagos, Nigeria",
    duration: "2017 - 2023",
    grade: "Second Class Upper Division",
  },
  
  {
    icon: <ImportContactsOutlinedIcon color="primary"/>,
    degree: "Chartered Insurance Institute of Nigeria (CIIN)",
    school: "Associate Level",
    duration: "2020",
  },
  {
    icon: <WorkspacePremiumOutlinedIcon color="primary"/>,
    degree: "Soft Skills Development Training",
    school: "Side Hustle NG",
    duration: "2022",
  },
  {
    icon: <WorkspacePremiumOutlinedIcon color="primary"/>,
    degree: "Digital Marketing & Content Creation",
    school: "Jobberman Nigeria",
    duration: "In Progress",
  },
];

const EducationSection = () => {
  return (
    <>
        {educationData.map(data=>{
            return(
                <>
                    <div className="col-12 col-md-8 col-lg-6 card shadow-sm border-0 rounded-3 p-3 mb-4">
                    <div className="d-flex align-items-center">
                        <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: "50px", height: "50px" }}>
                        {data.icon}
                        </div>
                        <div>
                        <h5 className="fw-bold mb-1">{data.degree}</h5>
                        <p className="mb-0 text-muted">{data.school}</p>
                        <p className="mb-0 text-muted">{data.duration}</p>
                        <p className="text-primary mb-0">{data.grade}</p>
                        </div>
                    </div>
                    </div>
                </>
            )
        })}
    </>
    
  )
}

export default EducationSection