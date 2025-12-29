
         import CTA from "../components/CTA";
import Info from "../components/Info";
import MarqueeHeadline from "../components/MarqueeHeadline";
import "../styles/about.css";

const About = () => {
  return (
    <div>
      <div className="about">
         <h1 className="about-title">About Us</h1>
      </div>

      <MarqueeHeadline />

    
      <section className="founders-1">
        <div className="founders-left">
          <h2>Founders</h2>
        </div>

        <div className="founders-grid">
         
          <div className="founder-card">
            <div className="founder-image sophia"></div>
            <div className="founder-info pink">
              <h3>Sophia Bennett</h3>
              <p>Founder & Instructor</p>
            </div>
          </div>

       
          <div className="founder-card">
            <div className="founder-image alisa"></div>
            <div className="founder-info mint">
              <h3>Alisa Morris</h3>
              <p>Founder & Program Manager</p>
            </div>
          </div>
        </div>
      </section>

<section className="instructors">
  <div className="instructors-left">
    <h2>Instructors</h2>
  </div>

  <div className="instructors-grid">
   
    <div className="instructor-card">
      <h3>Maya Rodriguez</h3>
      <span>Modern & Contemporary Instructor</span>
      <p>
        Maya's passion for modern and contemporary dance is infectious.
        With a background in performance and choreography, she brings a
        dynamic and expressive approach to her classes. She has been immersed
        in the culture for over a decade, mastering various styles from
        old-school grooves to contemporary beats.
      </p>
    </div>

    <div className="instructor-card">
      <h3>Kai Chen</h3>
      <span>Hip Hop Foundations & Freestyle Instructor</span>
      <p>
        Kai's energy and love for hip hop are undeniable. He has been immersed
        in the culture for over a decade, mastering various styles from
        old-school grooves to contemporary beats. Kai's classes are a blend of
        technical instruction and creative freedom, encouraging students to
        develop their own unique style.
      </p>
    </div>

  
    <div className="instructor-card">
      <h3>Lena Evans</h3>
      <span>Jazz Technique & Jazz Funk Instructor</span>
      <p>
        Lena brings a vibrant and dynamic energy to her jazz classes. With a
        strong foundation in classical jazz technique, she also loves to
        explore the funky, high-energy side of the style. Lena's classes focus
        on building strength, flexibility, and musicality.
      </p>
    </div>

    <div className="instructor-card">
      <h3>Noah Sinclair</h3>
      <span>Improvisation for Performance Instructor</span>
      <p>
        Noah is a master of spontaneous movement and connection. He has a deep
        understanding of contact improvisation and its ability to foster trust
        and communication through touch and weight sharing.
      </p>
    </div>


    <div className="instructor-card">
      <h3>Jasmine Patel</h3>
      <span>Modern & Contemporary Instructor</span>
      <p>
        Jasmine has a gift for making modern dance accessible and enjoyable for
        beginners. Her classes are a gentle introduction to the fundamental
        principles of modern movement.
      </p>
    </div>

    <div className="instructor-card">
      <h3>Ricky Gomez</h3>
      <span>Hip Hop Choreography Instructor</span>
      <p>
        Ricky brings a contagious passion and a wealth of experience to his hip
        hop choreography classes. He has worked with numerous dance crews and
        artists, developing a sharp eye for detail.
      </p>
    </div>
  </div>

  
  <div className="instructors-bottom">
    <div className="space-image"></div>
    <div className="space-text">
      <h3>Our Space</h3>
      <p>
        Whether you're a beginner looking to explore expressive movement or an
        advanced dancer ready to refine your technique, we have classes for you!
        Join our weekly sessions, <span>drop in for open-level classes</span>,
        or take part in our upcoming choreography series.
      </p>
    </div>
  </div>
</section>

      <CTA />
      <Info />
    </div>
  );
};

export default About;


