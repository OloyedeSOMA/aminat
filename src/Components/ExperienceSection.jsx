import React from "react";
import LuggageOutlinedIcon from '@mui/icons-material/LuggageOutlined';
import WorkIcon from "@mui/icons-material/Work";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Element } from "react-scroll";

const ExperienceSection = () => {
  const experienceData = [
    {
      title: "Benefits and Claims Officer",
      company: "AIICO Insurance Plc",
      location: "Lagos",
      date: "Jan 2025 - Present",
      responsibilities: [
        "Investigate and evaluate claims to determine eligibility, accuracy, and policy compliance",
        "Process and authorize claim settlements while ensuring timely and accurate disbursements",
        "Maintain detailed records of claims history, client communication, and policy updates",
        "Collaborate with cross-functional teams to improve claim turnaround time and client satisfaction",
      ],
    },
    {
      title: "Underwriter, Corporate Division",
      company: "AIICO Insurance Plc",
      location: "Lagos",
      date: "Jan 2024 - Jan 2025",
      responsibilities: [
        "Assessed corporate client applications to evaluate risks and recommend appropriate insurance coverage",
        "Prepared competitive premium quotes using regulated pricing models and internal benchmarks",
        "Conducted financial and background assessments to guide underwriting decisions",
        "Analyzed client data to maintain risk balance and support predictable long-term outcomes",
      ],
    },
    {
      title: "Supervisor, Eatery Operations",
      company: "Dynamic Munchies",
      location: "Lagos",
      date: "May 2023 - Jun 2023",
      responsibilities: [
        "Managed a team of frontline staff, oversaw daily operations and ensured high service standards",
        "Implemented process improvements that boosted customer satisfaction and reduced wait times",
        "Coordinated shift scheduling, inventory control, and cash management",
      ],
    },
    {
      title: "Leadership Roles",
      company: "Leadership & Volunteering Experience",
      location: "UNILAG / Nigeria",
      date: "",
      responsibilities: [
        "Team Lead - Asisa Skills and Entrepreneurship Program, UNILAG",
        "Student Ambassador - Cowrywise, Nigeria",
      ],
    },
  ];

  return (
    <Element name="experience" className="container my-5">
      <h3 className="fw-bold text-center mb-4">Experience</h3>
      <div className="row justify-content-center">
        {experienceData.map((exp, i) => (
          <div key={i} className="col-12 col-md-6 mb-4 d-flex" >
            <div className="card shadow-sm border-0 rounded-3 p-3 w-100" style={{backgroundColor:"#F9FAFB"}}>
              <div className="d-flex align-items-center mb-2">
                <LuggageOutlinedIcon color="primary" className="me-2" />
                <div>
                  <h5 className="fw-bold mb-1">{exp.title}</h5>
                  <p className="mb-0 text-muted">
                    {exp.company} - {exp.location}
                  </p>
                  <p className="mb-0 text-muted">{exp.date}</p>
                </div>
              </div>
              <ul className="list-unstyled mb-0">
                {exp.responsibilities.map((item, index) => (
                  <li key={index} className="d-flex align-items-start mb-2">
                    <CheckCircleIcon
                      color="success"
                      className="me-2 mt-1"
                      fontSize="small"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Element>
  );
};

export default ExperienceSection;
