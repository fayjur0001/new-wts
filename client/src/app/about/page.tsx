import React from 'react'

import Navbar from "@/src/components/Navbar/Navbar";
import AnnouncementBar from "@/src/components/AnnouncementBar/AnnouncementBar";
// import AboutSection from "@/src/components/AboutSection/AboutContent/AboutContent";
// import ProfileCard from "@/src/components/AboutSection/ProfileCard/ProfileCard";
// import ExperienceList from "@/src/components/AboutSection/ExperienceList/ExperienceList";
// import ContactInfo from "@/src/components/AboutSection/ContactInfo/ContactInfo";
// import CertificationList from "@/src/components/AboutSection/CertificationList/CertificationList";
// import ResumeDownload from "@/src/components/AboutSection/ResumeDownload/ResumeDownload";
// import AboutContent from '@/src/components/AboutSection/AboutContent/AboutContent';
import AboutSection from '@/src/components/AboutSection/AboutSection';

import Clients from "@/src/components/Clients/Clients";
import Footer from "@/src/components/Footer/Footer";

export default function Page() {
  return (
    <main>
      <AnnouncementBar />
      <Navbar />
      <AboutSection />
      {/* <ProfileCard />
      <ExperienceList />
      <CertificationList />
      <ContactInfo />
      <ResumeDownload />
      <AboutContent /> */}
      <Clients />
      <Footer />
    </main>
  );
}






