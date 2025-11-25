import React from 'react'
import "./Bhome.css"


function Bhome() {
  return (
<div className="hero">
      <img
        src="https://assets.nflxext.com/ffe/siteui/vlv3/6fd9d446-cd78-453a-8c9c-417ed3e00422/web/TN-fr-20251117-TRIFECTA-perspective_7b40be00-cba1-43aa-8da9-3a72938f1c75_large.jpg"
        alt="Banner"
        className="hero-banner"
      />

    <div className="hero-content" >
        
        <h1 className="hero-title">Unlimited movies, TV shows, and more</h1>
        <p className="hero-desc">Starts at USD 3.99. Cancel anytime.</p>
        <p className="hero-des">Ready to watch? Enter your email to create or restart your membership.</p>
        
        <div className="email-container">
          <input 
            type="email" 
            className="email-input" 
            placeholder="Email address" 
          />
          <button className="email-btn">Get started <span>›</span></button>
        </div>

    </div>
</div>
  );
};

export default Bhome
