import Flow from "../components/Flow";
import Vision from "../components/Vision";
import Founders from "../components/Founders";
import CTA from "../components/CTA";
import ClassesSection from "../components/Classessection";
import Info from "../components/Info";
import MarqueeHeadline from "../components/MarqueeHeadline";

function Home() {
  return (
    <>
      <Flow />
      <Info/>
      <MarqueeHeadline/>
      <Vision />
      <ClassesSection />
      <Founders />
      <CTA />
     
    </>
  );
}

export default Home;
