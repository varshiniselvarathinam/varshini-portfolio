
import React from "react";
import { profile } from "../../data/portfolio";
import { publicAsset } from "../../utils/publicAsset";

function Home() {
  return (
    <section id="home" className="home-section">

      <p className="home-small-text">HELLO, I'M</p>

      <h1>
        Varshini
        <br />
        <span>Selvarathinam.</span>
      </h1>

      <h3>
        Aspiring Software Engineer | Web Developer
      </h3>

      

      <div className="home-buttons">
        <a
          href={publicAsset(profile.resume)}
          download
          className="primary-button"
        >
          Download Resume
        </a>

        <a
          href="#contact"
          className="secondary-button"
        >
          Contact Me
        </a>
      </div>

    </section>
  );
}

export default Home;
