import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1 className="about-title">About Homstruck</h1>
        <div className="about-content">
          <p>
            <strong>Homstruck</strong> is a pioneering digital platform solely developed and operated by <strong>Siddhartha Gorai</strong>, a teenager rising student and aspiring entrepreneur from Bankura, West Bengal. Born out of a real-world problem and a strong vision for modernization, Homstruck is the first-ever online solution in the region for browsing and ordering essential construction materials—starting with bricks and stone chips.
          </p>

          <p>
            In an area where no brand or reseller has yet brought construction materials online, Homstruck fills a critical gap by offering a simple, web-based platform where local contractors, builders, and customers can place orders with just a few taps. The website is fully browser-compatible and designed to be even easier than national platforms; no tech skills required.
          </p>

          <p>
            The idea of Homstruck rised in Siddhartha's mind when he was in class 10. In the era of technology, people often buy cloths, groceries & food online. Homstruck, allows potential customers to build homes by ordering construction materials online via Homstruck's website, completing most of the process.
          </p>
          <p>
            To ease up the ordering process, from June 2025, Homstruck has removed its Login/Signup process from its website, making it a easy-accessible construction materials ordering platform.
          </p>
          <p>
            At launch, Homstruck’s operations are focused on the town of Bankura, with occasional service across the wider district. The platform resells branded construction materials without manufacturing its own goods.
          </p>

          <p>
            While Homstruck currently makes little to no profit-margin, it is designed for future scalability. By 2027, it aims to expand across the district; by 2029, all of West Bengal; and by 2031, the entire nation. A global vision for 2032 is also in place—making Homstruck not just a platform, but a movement to bring the construction supply chain online for everyone.
          </p>

          <p className="closing-quote">
            <em>Homstruck represents what can happen when a single student takes on a real-world challenge with grit, vision, responsibility, courage, and code.</em>
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;