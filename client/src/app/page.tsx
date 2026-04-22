import Navbar from "../components/Navbar/Navbar";
import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar";
import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import WhyHireme from "../components/WhyHireme/WhyHireme";
import Footer from "../components/Footer/Footer";
import Clients from "../components/Clients/Clients";


export default function Page() {
  return (
    <main>
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <Services />
      <WhyHireme />
      <Clients />
      <Footer />
    </main>
  );
}
