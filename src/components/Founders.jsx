import "../styles/founders.css"

function Founders() {
  return (
    <section className="founders">
      <div className="quote">
        <h2>Our Founders</h2>
        <p>
          "Find your flow, and dance your truth."
          <br /><br />— Sophia Bennett
        </p>
      </div>

   <div className="founder-images">
  <div className="founder-card one">
    <div className="founder-label pink">
      <h3>Sophia Bennett</h3>
      <span>Founder & Instructor</span>
    </div>
  </div>

  <div className="founder-card two">
    <div className="founder-label blue">
      <h3>Alisa Morris</h3>
      <span>Founder & Program Manager</span>
    </div>
  </div>
</div>

    </section>
  );
}

export default Founders;

