import React, {useContext} from "react";
import "./Progress.scss";
import {illustration, techStack} from "../../portfolio";
import {Fade} from "react-reveal";
import Build from "../../assets/lottie/build";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import StyleContext from "../../contexts/StyleContext";

export default function StackProgress() {
  const {isDark} = useContext(StyleContext);

  if (techStack.viewSkillBars) {
    return (
      <Fade bottom duration={1000} distance="20px">
        <div className="skills-container">
          <div className="skills-bar">
            <h1
              className={isDark ? "dark-mode skills-heading" : "skills-heading"}
            >
              Proficiency
            </h1>
            {techStack.experience.map((exp, i) => {
              const progressStyle = {
                width: exp.progressPercentage
              };
              return (
                <div key={i} className="skill">
                  <div className="skill-header">
                    <span
                      className={isDark ? "dark-mode skill-name" : "skill-name"}
                    >
                      {exp.Stack}
                    </span>
                    <span
                      className={
                        isDark ? "dark-mode skill-level" : "skill-level"
                      }
                    >
                      {exp.level || exp.progressPercentage}
                    </span>
                  </div>
                  <div className="meter">
                    <span style={progressStyle}></span>
                  </div>
                  {exp.description && (
                    <p
                      className={
                        isDark
                          ? "dark-mode skill-description"
                          : "skill-description"
                      }
                    >
                      {exp.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="skills-image">
            {illustration.animated ? (
              <DisplayLottie animationData={Build} />
            ) : (
              <img
                alt="Skills"
                src={require("../../assets/images/skill.svg")}
              />
            )}
          </div>
        </div>
      </Fade>
    );
  }
  return null;
}
