import Navbar from "../components/Navbar/Navbar";
import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar";
import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import WhyHireme from "../components/WhyHireme/WhyHireme";
import Clients from "../components/Clients/Clients";
import Footer from "../components/Footer/Footer";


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
