import React from "react";

const Hero = ({ title, imageUrl }) => {
  return (
    <>
      <div className="hero container">
        <div className="banner">
          <h1>{title}</h1>
          <p>
            octodox is an documents a modern hospital institute designed to deliver comprehensive healthcare with precision, empathy, and efficiency. The system architecture supports a multidisciplinary team of medical professionals who provide personalized treatment plans tailored to each patient's needs. Through detailed module breakdowns, workflow mappings, and exportable reports, the documentation captures the institute’s commitment to wellness, safety, and operational excellence. From patient intake to discharge protocols, every component is structured to reflect a seamless journey toward optimal health—showcased through Octodoc’s formal chapters and technical indexes..
          </p>
        </div>
        <div className="banner">
          <img src={imageUrl} alt="hero" className="animated-image" />
          <span>
            <img src="/Vector.png" alt="vector" />
          </span>
        </div>
      </div>
    </>
  );
};

export default Hero;