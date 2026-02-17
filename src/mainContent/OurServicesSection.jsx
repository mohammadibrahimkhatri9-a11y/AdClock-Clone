import React from "react";
import "./OurServices.css";

function OurServices() {
  const services = [
    {title : "Social Media Marketing" , imageSrc : "https://adclock.in/wp-content/uploads/2023/10/consulting-19b.png" , description : "Social Media Marketing leverages platforms like Facebook, Instagram, Twitter, and LinkedIn to engage, inform, and convert audiences. Harness the power of these top platforms for impactful brand exposure and meaningful customer connections." , category:"Marketing"} ,
    {title : "Digital Advertising" , imageSrc : "https://adclock.in/wp-content/uploads/2023/10/consulting-20.png" , description : "Digital Advertising, including Facebook Ads Manager and Google Ads, drives targeted traffic and conversions. Maximize reach and ROI with precise ad placement, audience targeting, and data-driven strategies." , category:"Community"} ,
    {title : "Google Business Profile" , imageSrc : "https://adclock.in/wp-content/uploads/2023/10/consulting-21b.png" , description : "Google Business Profile (Formerly – Google My Business) optimizes local visibility. Manage your online presence, connect with customers, and drive foot traffic with ease. Elevate your business’s local search ranking effortlessly." , category:"Community"} ,
  ];
  return (
    <div className="OurServicesSection">
      <div className="services-content">
        <h2 className="services-heading">Our Services</h2>
        <p className="services-text">
          Unlock Your Business Potential with Our Range of Solutions{" "}
        </p>

        <div className="services-list">
          {services.map((service, index) => (
            <div className="service-card" style={{ width: "18rem" }}>
                <h5 className="service-card-category">{service.category}</h5>

              <img src={service.imageSrc} className="service-card-img" alt={service.title} />
              <div className="service-card-body">
                <h5 className="service-card-title">{service.title}</h5>
                <p className="service-card-text">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OurServices;


