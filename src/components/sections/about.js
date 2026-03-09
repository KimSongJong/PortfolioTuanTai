import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(140px, 200px));
    grid-gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        content: 'â–¹';
        position: absolute;
        left: 0;
        color: var(--green);
        font-size: var(--fz-sm);
        line-height: 12px;
      }
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const skills = ['JavaScript (ES6+)', 'React.js', 'NestJS', 'Python', 'Java', 'HTML & CSS', 'Git', 'UX/UI Design'];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              Hello! My name is Tuan Tai and I love building things that live on the internet.
              My passion for programming began when I first wrote Python scripts to automate
              tasks, which quickly grew into a deep interest in software development across
              multiple domains.
            </p>

            <p>
              I currently work as a{' '}
              <a href="https://www.garena.vn/">
                Broadcast &amp; Operation Technician at Garena Vietnam
              </a>
              , where I operate and monitor broadcast equipment, manage live streaming systems, and
              ensure stable real-time transmissions for esports events and live productions.
            </p>

            <p>
              Outside of that, I have built a range of personal projects including a food delivery
              web app, a bus ticket booking platform, a face recognition system, and more using
              modern frameworks and tools across the full stack.
            </p>

            <p>Here are a few technologies I have been working with recently:</p>
          </div>

          <ul className="skills-list">
            {skills && skills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </StyledText>
      </div>
    </StyledAboutSection>
  );
};

export default About;