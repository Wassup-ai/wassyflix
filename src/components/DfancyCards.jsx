import React from 'react'
import "./DfancyCards.css"


function DfancyCards() {
  return (
  <div>
      <section className="reasons">
    <h2><b>More Reasons to Join</b></h2>
    <div className="reasons-grid">
      <div className="reason-card">
        <img src="/rrrr.png" alt="Icon" className="corner-icon" />
        <h3>Enjoy on your TV</h3>
        <p>Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>
      </div>
      <div className="reason-card">
        <img src="ddd.png" alt="Icon" className="corner-icon1" />
        <h3>Download your shows to watch offline</h3>
        <p>Save your favourites easily and always have something to watch.</p>
      </div>
      <div className="reason-card">
        <img src="ffff.png" alt="Icon" className="corner-icon2" />
        <h3>Watch everywhere</h3>
        <p>Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.</p>
      </div>
      <div className="reason-card">
        <img src="ccc.png" alt="Icon" className="corner-icon3" />
        <h3>Create profiles for kids</h3>
        <p>Send kids on adventures with their favourite characters in a space made just for them — free with your
          membership.</p>
      </div>
    </div>
   </section>
  </div>
  )
 }

export default DfancyCards
