import Info from "../components/Info";
import "../styles/classes.css";

const Classes = () => {
  return (

    <section >
      <div className="classes">
        <h1 className="classes-title">Classes</h1>
      </div>
      <div className="classes-booking">
        <div className="classes-left">
          <h1>
            Booking Experience <br /> for Classes
          </h1>
        </div>

        <div className="classes-grid">
         
          <div className="class-card">
            <div className="class-image c1">C1</div>
            <div className="class-content">
              <h3>Hip Hop Foundations</h3>
              <p>
                This class introduces hip hop dance, including isolations,
                popping, locking, and basic footwork.
              </p>
              <div className="class-footer">
                <span>Tuesdays 7:00 PM - 9:00PM</span>
                <button>Book Now</button>
              </div>
            </div>
          </div>

   
          <div className="class-card">
            <div className="class-image c2">C2</div>
            <div className="class-content">
              <h3>Hip Hop Freestyle</h3>
              <p>
                This class helps you develop your own unique movement vocabulary
                and respond to music in the moment.
              </p>
              <div className="class-footer">
                <span>Tuesdays 7:00 PM - 9:00PM</span>
                <button>Book Now</button>
              </div>
            </div>
          </div>

        
          <div className="class-card">
            <div className="class-image c4">C4</div>
            <div className="class-content">
              <h3>Jazz Technique</h3>
              <p>
                This class focuses on classic jazz styles while building
                strength, flexibility, and musicality.
              </p>
              <div className="class-footer">
                <span>Wednesdays 7:00 PM - 9:00PM</span>
                <button>Book Now</button>
              </div>
            </div>
          </div>

  
          <div className="class-card">
            <div className="class-image d5">D5</div>
            <div className="class-content">
              <h3>Jazz Funk</h3>
              <p>
                This class is perfect for those who love to dance with power and
                attitude.
              </p>
              <div className="class-footer">
                <span>Thursdays 7:00 PM - 9:00PM</span>
                <button>Book Now</button>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="class-card">
            <div className="class-image b2">B2</div>
            <div className="class-content">
              <h3>Contact Improvisation</h3>
              <p>
                This class focuses on movement through touch and weight sharing.
              </p>
              <div className="class-footer">
                <span>Fridays 7:00 PM - 9:00PM</span>
                <button>Book Now</button>
              </div>
            </div>
          </div>
        </div>

      </div>

      
      <div className="promise">
        <div className="promise-left">
          <h2>Our Promise</h2>
        </div>

        <div className="promise-right">
          <div className="promise-text">
            <p>
              Whether you're a beginner looking to explore expressive movement
              or an advanced dancer ready to refine your technique,
              we have classes for you!
            </p>
          </div>

          <div className="promise-image"></div>
        </div>
      </div>

    
      <Info />
    </section>
  );
};

export default Classes;
