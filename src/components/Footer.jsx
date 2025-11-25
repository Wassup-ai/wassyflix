import './Footer.css'

function Footer() {
  return (
    <div>
        <section class="footer-email-section">
      <p class="footer-title">
        Ready to watch? Enter your email to create or restart your membership.
      </p>
      <form class="email-form" action="#" method="POST">
        <input type="email" name="email" placeholder="Email address" required class="emaill-input" />
        <button type="submit" class="submit-button">
          <b>Get Started &gt;</b>
        </button>
      </form>
    </section>

    <footer class="footer-links-section">
      <div class="footer-contact">
        Questions? Contact us.
      </div>


      <ul class="footer-links-list">
        <li><a href="https://help.netflix.com/en/node/412">FAQ</a></li>
        <li><a href="https://help.netflix.com/en">Help Center</a></li>
        <li><a href="https://www.netflix.com/in/login?nextpage=https%3A%2F%2Fwww.netflix.com%2Fyouraccount">Account</a>
        </li>
        <li><a href="https://media.netflix.com/en/">Media Center</a></li>
        <li><a href="https://ir.netflix.net/ir-overview/profile/default.aspx">Investor Relations</a></li>
        <li><a href="https://jobs.netflix.com/">Jobs</a></li>
        <li><a href="https://help.netflix.com/en/node/14361">Ways to Watch</a></li>
        <li><a href="https://help.netflix.com/legal/termsofuse">Terms of Use</a></li>
        <li><a href="https://help.netflix.com/legal/privacy">Privacy</a></li>
        <li><a href="https://www.netflix.com/in/">Cookie Preferences</a></li>
        <li><a href="https://help.netflix.com/en/node/134094">Corporate Information</a></li>
        <li><a href="https://www.netflix.com/in/">Contact Us</a></li>
        <li><a href="https://fast.com/">Speed Test</a></li>
        <li><a href="https://help.netflix.com/legal/notices">Legal Notices</a></li>
        <li><a href="https://www.netflix.com/in/browse/genre/839338">Only on Netflix</a></li>
      </ul>

      <div class="footer-language-selector">
        <select>
          <option>English</option>
          <option>French</option>
          <option>Arabic</option>
        </select>
      </div>

      <div class="footer-copy">
        <b>Netflix Tunisia</b>
      </div>
    </footer>
    </div>
  )
}

export default Footer
