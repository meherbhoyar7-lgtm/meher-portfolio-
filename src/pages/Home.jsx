import React from 'react';
import PageWrapper from '../components/PageWrapper';
import CinematicHero from '../components/cinematic/CinematicHero';
import CinematicAbout from '../components/cinematic/CinematicAbout';
import CinematicExperience from '../components/cinematic/CinematicExperience';
import CinematicSkills from '../components/cinematic/CinematicSkills';
import CinematicProjects from '../components/cinematic/CinematicProjects';
import CinematicAchievements from '../components/cinematic/CinematicAchievements';
import CinematicGithub from '../components/cinematic/CinematicGithub';
import SocialDashboard from '../components/dashboard/SocialDashboard';
import CinematicBlog from '../components/cinematic/CinematicBlog';
import CinematicContact from '../components/cinematic/CinematicContact';

const Home = () => {
  return (
    <PageWrapper>
      <main>
        <CinematicHero />
        <CinematicAbout />
        <CinematicExperience />
        <CinematicSkills />
        <CinematicProjects />
        <CinematicAchievements />
        <CinematicGithub />
        <SocialDashboard />
        <CinematicBlog />
        <CinematicContact />
      </main>
    </PageWrapper>
  );
};

export default Home;
