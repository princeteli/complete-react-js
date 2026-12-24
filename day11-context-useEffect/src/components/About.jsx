import React, { useEffect } from "react";

const About = () => {
  let interval = setInterval(() => {
    console.log("hey i am About...");
  }, 1000);

  useEffect(() => {
    console.log("about rendering...");

    return () => {
      clearInterval(interval);
      console.log("about jaa chuka hai ");
    };
  }, []);
  return (
    <div>
      <h2>About</h2>
    </div>
  );
};

export default About;
