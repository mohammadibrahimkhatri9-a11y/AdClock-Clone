import React, { useState } from "react";
import "./Testimonials.css";
import Carousel from "react-bootstrap/Carousel";
// import ExampleCarouselImage from "components/ExampleCarouselImage";

function Testimonials() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const Testimonials = [
    {
      Text: `"AdClock has proven to be an invaluable asset to our business. Their mastery of social media marketing has not only led to a remarkable surge in revenue but also a substantial expansion of our customer base. Their innovative strategies and unwavering dedication make them a standout agency in the field. We wholeheartedly endorse AdClock for their exceptional work and look forward to a continued partnership in achieving even greater success."`,
      by: " - Neha Khandelwal",
    },

    {
      Text: `"It's been two year, and the team has never failed to meet or exceed expectations. We've been successful in raising brand awareness and generating new business on a continual basis. We are grateful for their exceptional proactiveness, high level of communication, and ability to deliver on promises."`,
      by: " - Nikita Deshmukh",
    },

    {
      Text: `"Definitely the best digital marketing agency I've worked with in Indore. They are GMB experts. Despite the fact that SEO is a lengthy process, their advice and consultation yielded results in just two months, with my ranking increasing organically."`,
      by: " - Abhinav Bhatia",
    },
  ];
  return (
    <div className="Main-testimonial">
      <h2 className="testi-head">
        Testimonials
      </h2>
       <img
          src={require("./image.png")}
          alt="Testimonials Image"
          width={"20px"}
          className="testi-img"
        />

      <Carousel activeIndex={index} onSelect={handleSelect} data-bs-theme="dark">
        {Testimonials.map((testimonial, i) => (
          <Carousel.Item key={i}>
            {/* <ExampleCarouselImage text="First slide" /> */}
            <div className="testimonial-item"> 
                <p className="paga">{testimonial.Text}</p>
                <p className="by">{testimonial.by}</p>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default Testimonials;
