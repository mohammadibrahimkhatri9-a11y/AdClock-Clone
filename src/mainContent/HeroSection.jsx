import React from "react";
import "./HeroSection.css";

function HeroSection() {

    const servicesInto = [
        { id: 1, imgSrc: "https://adclock.in/wp-content/uploads/2023/10/consulting-35.png" , text : "Social Media Marketing" },
        { id: 2, imgSrc: "https://adclock.in/wp-content/uploads/2023/10/consulting-34.png" , text : "Digital Advertising" },
        { id: 3, imgSrc: "https://adclock.in/wp-content/uploads/2023/10/consulting-33-1.png" , text : "Google Business Profile" },
    ];

  return (
    <div className="HeroSection">
      <h1 className="Main-slogan-line">Unlocking Your Brand’s Potential</h1>
      <p className="small-para">
        Are you ready to take your brand to the next level? AdClock is here to
        help. Let us bring your vision to life with our innovative ideas and
        exceptional results
      </p>

      <button className="hero-btn">Get A Free Consultation</button>

      <div className="services-cards-div">
        {servicesInto.map((item, index) => (
          <div class="card" >
            <img src={item.imgSrc} class="card-img-top" alt={item.imgSrc}/>
            <div class="card-body">
              <p class="card-text">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HeroSection;
