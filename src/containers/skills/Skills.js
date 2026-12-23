import React, {useContext, useState} from "react";
import "./Skills.scss";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import {illustration, skillsSection} from "../../portfolio";
import {Fade} from "react-reveal";
import codingPerson from "../../assets/lottie/codingPerson";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import StyleContext from "../../contexts/StyleContext";

const LISTENBRAINZ_COLLAGE_URL =
  "https://api.listenbrainz.org/1/art/lps-on-the-floor/arunanthivi/this_week/750";

export default function Skills() {
  const {isDark} = useContext(StyleContext);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!skillsSection.display) {
    return null;
  }

  const toggleFlip = () => {
    setIsFlipped(prev => !prev);
  };

  const handleKeyDown = e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div className={isDark ? "dark-mode main" : "main"} id="skills">
      <div className="skills-main-div">
        <Fade left duration={1000}>
          <div className="skills-image-div">
            <div
              className={`skills-flip-card${isFlipped ? " is-flipped" : ""}`}
              onClick={toggleFlip}
              onKeyDown={handleKeyDown}
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label="Toggle ListenBrainz weekly stats collage"
              title="Click to flip"
            >
              <div className="skills-flip-card-inner">
                <div className="skills-flip-card-front">
                  {illustration.animated ? (
                    <DisplayLottie animationData={codingPerson} />
                  ) : (
                    <img
                      alt="Man Working"
                      src={require("../../assets/images/developerActivity.svg")}
                    ></img>
                  )}
                </div>
                <div className="skills-flip-card-back">
                  <object
                    className="skills-listenbrainz-collage"
                    data={LISTENBRAINZ_COLLAGE_URL}
                    type="image/svg+xml"
                    aria-label="ListenBrainz weekly grid stats collage"
                  >
                    ListenBrainz weekly stats collage
                  </object>
                </div>
              </div>
            </div>
          </div>
        </Fade>
        <Fade right duration={1000}>
          <div className="skills-text-div">
            <h1
              className={isDark ? "dark-mode skills-heading" : "skills-heading"}
            >
              {skillsSection.title}{" "}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle skills-text-subtitle"
                  : "subTitle skills-text-subtitle"
              }
            >
              {skillsSection.subTitle}
            </p>
            <SoftwareSkill />
            <div>
              {skillsSection.skills.map((skills, i) => {
                return (
                  <p
                    key={i}
                    className={
                      isDark
                        ? "dark-mode subTitle skills-text"
                        : "subTitle skills-text"
                    }
                  >
                    {skills}
                  </p>
                );
              })}
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
}
