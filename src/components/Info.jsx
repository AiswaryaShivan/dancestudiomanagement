import "../styles/info.css";
function Info() {
    return (
        <section className="info">
  <h1>
    Mov.<br />Stu.
  </h1>

  <div className="block">
    <p className="label">Email:</p>
    <p className="value">hello@figma.com</p><br/>

    <p className="label">Instagram:</p>
    <p className="value">@figma</p><br/>

    <p className="label">Facebook:</p>
    <p className="value">figma</p>
  </div>

  <div className="block">
    <p className="label">Address:</p>
    <p className="value">224 Candyland Lane, Brooklyn, NY <br/> (646) 555-4567</p><br/>
  

    <p className="copyright">
      Movement Studios©<br />2025 All Rights Reserved
    </p>
  </div>

  <div className="info-actions">
    <div className="action socials">Our Socials</div>
    <div className="action email">Email us</div>
    <div className="action book">Book with us</div>
  </div>
</section>

    );
}

export default Info;
