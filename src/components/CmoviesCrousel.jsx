import React from 'react'
import './CmoviesCrousel.css'


function CmoviesCrousel() {
  return (
    <div>
      <section className="trending">
    <h2><b>Trending Now</b></h2>
    <div className="scrolling">
       <div className="card"> 
          <img 
          src="https://occ-0-55-1490.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABUe33t8oHLW3x84tlq4cjClYWMfOHZX3l1qYae1AweKqOnGhJf0t-BQnv-RH2zSqOznTw_lNwfWjI2lYSLz1OvnVAvYOtDa8rkk.jpg?r=289"
          alt="Movie 1" />
          <span className="rank-number">1</span>
       </div>

      <div className="card"> 
          <img 
          src="https://cdn.dribbble.com/userupload/15632169/file/original-e8c1abbabd1f0100eeb8a927258db3d9.jpg?resize=400x0"
          alt="Movie 2" />
          <span className="rank-number">2</span>
     </div>

      <div className="card"> 
        <img 
        src="https://occ-0-55-1490.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABZV4NmkRBbtoq8O_5Aro81rbq4CRwiku0decuhWlpXGKK4pGsQ9LDCWu_Yf0jv8z5goKbOMQxZ-7ZJDxzXDBbkQcobG_TzvyQsNq6FqbmzhZ-z2jB5kKb1mk6-4mwpXXdznp.jpg?r=609"
        alt="Movie 3" />
        <span className="rank-number">3</span>
        </div>

      <div className="card"> 
        <img 
        src="https://m.media-amazon.com/images/I/61boFr6SYZL._AC_UF1000,1000_QL80_.jpg" 
        alt="Movie 4" />
        <span className="rank-number">4</span>
     </div>

      <div className="card"> 
        <img
          src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/thriller-movie-poster-template-design-60810b48f828d913da224f313a7732d1_screen.jpg?ts=1669109260"
          alt="Movie 5" />
         <span className="rank-number">5</span>
         </div>
      <div className="card"> 
        <img
          src="https://occ-0-4609-784.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABWox8fUepU_Kn7jcPV1sPZEn3v8ovNIOJSeKIAZUF55_oTe2bLE6oLSRkfgAZjOBFybDRonQT-6GYfnPvQnDmxsqGevIsRu591_PyVBssG-6g_fj6pIU5WGIGJuH-vetNpi8.jpg?r=175"
          alt="Movie 6" />
          <span className="rank-number">6</span>
          </div>
      <div className="card"> 
        <img 
        src="https://m.media-amazon.com/images/I/71ntZpru-4L.jpg" 
        alt="Movie 7" />
        <span className="rank-number">7</span>
        </div>
      <div className="card">
        <img
          src="https://64.media.tumblr.com/eacd7bc6999b55477cf2dc9f20c318e6/abcb2dee99d386d3-81/s2048x3072/f97d62eb3a4aad1547b25f28b20286c165896a0a.jpg"
          alt="Movie 8" /> <span className="rank-number">8</span>
          </div>
      <div className="card"><img
          src="https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/2518eb113535837.602a4c183dd5d.jpg"
          alt="Movie 9" /><span className="rank-number">9</span>
          </div>
      <div className="card"><img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt4tizac49jL5xgHYhdHnqRFO37Avua0wVSg&s"
          alt="Movie 10" /><span className="rank-number">10</span>
          </div>

    </div>
  </section>
    </div>
  )
}

export default CmoviesCrousel
