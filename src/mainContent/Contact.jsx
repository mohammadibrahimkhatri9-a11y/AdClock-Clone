import React from "react";
import "./Contact.css";
import { MdEmail } from "react-icons/md";
import { MdLocationPin } from "react-icons/md";
function Contact() {
  return (
    <div className="contact-section">
      <div className="contact-info">
        <h1 className="contact-heading">Contact Us</h1>
        <p className="contact-tagline">
          We value your interest in our services. Whether you have a question,
          want to explore collaboration possibilities, or require expert advice,
          we are here to assist you.
        </p>

        <form className="contact-form">
         
          <div class="mb-3">
            <label for="exampleInputPassword1" class="form-label">
              Name
            </label>
            <input
              type="text"
              class="form-control"
              id="exampleInputName1"
            />
          </div>

           <div class="mb-3">
            <label for="exampleInputEmail1" class="form-label">
              Email address
            </label>
            <input
              type="email"
              class="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
            <div id="emailHelp" class="form-text">
              We'll never share your email with anyone else.
            </div>
          </div>
          <div class="form-floating">
            <textarea
              class="form-control"
              placeholder="Enter Your Message here"
              id="floatingTextarea2"
              style={{ height: 100 }}
            ></textarea>
            <label for="floatingTextarea2">Message</label>
          </div>
          <br />
          <br />
          <button type="submit" class="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
      <div className="contact-details">
        <div>
          <div>
            <h3 className="Detail-heading">
              <MdEmail /> Email:
            </h3>
            <span className="detail-text">adclockdigital@gmail.com</span>
          </div>

          <div>
            <h3 className="Detail-heading">
              <MdLocationPin /> Location:
            </h3>
            <span className="detail-text location">Indore, India</span>
          </div>
        </div>
        <br />
        <br />
        <br />
        <br />
        <img
          src="https://adclock.in/wp-content/uploads/2023/10/consulting-36.png"
          className="detail-img"
        />
      </div>
    </div>
  );
}

export default Contact;
