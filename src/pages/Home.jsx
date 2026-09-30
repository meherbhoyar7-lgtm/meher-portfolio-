import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import SkillsMatrix from '../components/SkillsMatrix';
import Hackathons from '../components/Hackathons';
import ProjectsGrid from '../components/ProjectsGrid';
import Testimonials from '../components/Testimonials';
import GithubStats from '../components/GithubStats';
import PageWrapper from '../components/PageWrapper';

const Home = () => {
  return (
    <PageWrapper>
      <Hero />
      <About />
      <GithubStats />
      <Experience />
      <SkillsMatrix />
      <Hackathons />
      <ProjectsGrid />
      <Testimonials />
    </PageWrapper>
  );
};

export default Home;
