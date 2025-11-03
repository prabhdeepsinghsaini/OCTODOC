import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
            We are a passionate team of developers working together in 2025 to build impactful web applications using the MERN stack—MongoDB, Express.js, React.js, and Node.js. Our journey is driven by curiosity, creativity, and a shared love for clean code and meaningful documentation.
          </p>
          <p>We are all in 2025!</p>
          <p>We are working on a MERN STACK PROJECT.</p>
          <p>
           This project represents more than just lines of JavaScript—it’s a collaborative effort to design scalable systems, refine technical reports, and deliver seamless user experiences. We believe in learning by building, documenting by understanding, and growing through feedback.
Whether we’re debugging APIs, styling React components, or exporting polished reports, we do it with enthusiasm and precision. Because for us, coding isn’t just a skill—it’s fun, it’s expressive, and it’s the bridge between ideas and impact

          </p>
        </div>
      </div>
    </>
  );
};

export default Biography;