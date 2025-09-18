import React from "react";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const ContactSection = () => {
  return (
    <div className="container my-5">
      <h3 className="fw-bold text-center mb-4">Get In Touch</h3>
      <div className="row">
        {/* Contact Information */}
        <div className="col-md-4 mb-4">
          <h5 className="fw-bold mb-3">Contact Information</h5>
          <p><EmailIcon color="primary" className="me-2" /> amina.toyede2017@gmail.com</p>
          <p><PhoneIcon color="primary" className="me-2" /> +234 903 054 3846</p>
          <p><LocationOnIcon color="primary" className="me-2" /> Mushin, Lagos, Nigeria</p>

          <h6 className="fw-bold mt-4">Connect</h6>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <LinkedInIcon fontSize="large" color="primary" />
          </a>
        </div>

        {/* Contact Form */}
        <div className="col-md-8">
          <form className="card p-4 shadow-sm border-0 rounded-3">
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Name" />
            </div>
            <div className="mb-3">
              <input type="email" className="form-control" placeholder="Email" />
            </div>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Subject" />
            </div>
            <div className="mb-3">
              <textarea className="form-control" rows="4" placeholder="Message"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Send Message ✈
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
