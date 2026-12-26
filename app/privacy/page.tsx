import Legal, { Email, SellerAddress, SellerName, legalMetadata } from "../../components/Legal";
import { seller } from "../../content/seller";

export const metadata = legalMetadata("Privacy", "What Tingle saves, where it is saved, and who can see it.");

export default function Privacy() {
  return (
    <Legal title="Privacy" current="/privacy">
      <p>Children can play Tingle without an account. We do not ask a child for a name, an email address, a photo or a location, and we show no ads.</p>
      <p><SellerName />, <SellerAddress />, {seller.country}, decides how personal data is used on tingle.digital and is its data controller. For any question about privacy, write to <Email />.</p>

      <h2>What stays on your device</h2>
      <p>Your browser saves the words learned, passport stamps, game progress and chosen language. On the word cards page it also saves colour choices and the name you give your companion. This information is not sent to us. You can delete it by clearing the site data in your browser.</p>
      <p>To choose the first city, the game reads the time zone set on the device. It does this on the device and does not send it to us.</p>
      <p>The word cards page reads words aloud with the speech feature of your browser. Some browsers create that speech on their maker’s servers, and then the English word is sent there.</p>

      <h2>What we receive</h2>
      <ul>
        <li><b>Visit statistics.</b> We use Vercel Web Analytics to see how many people visit. It records the page, the time, the site you came from, an approximate place such as a city, and the type of device and browser. It uses no cookies, does not link visits to a person, and drops the code that recognises a visit after 24 hours. We use this to improve Tingle, which is our legitimate interest.</li>
        <li><b>Technical records.</b> Our hosting company, Vercel, handles IP addresses and similar request data to deliver the site and keep it safe. This is also our legitimate interest.</li>
        <li><b>Emails.</b> If you write to us, we receive your address and your message. We use them to answer you.</li>
        <li><b>Purchases.</b> If an adult buys Tingle Plus, Paddle collects the name, email, country and payment details. We never see the full card number. Paddle gives us what we need to open Plus and help with the order, such as the email, country, product and date. We need this to keep our agreement with you and to follow tax law.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We do not sell personal data. We share it only with:</p>
      <ul>
        <li><a href="https://vercel.com/legal/privacy-policy">Vercel</a>, which hosts the site and provides the visit statistics;</li>
        <li><a href="https://www.paddle.com/legal/privacy">Paddle</a>, our reseller and Merchant of Record, which uses purchase data under its own privacy policy;</li>
        <li>our email provider, accountants or lawyers, when they need it to help us;</li>
        <li>authorities, when the law requires it.</li>
      </ul>
      <p>These companies may handle data outside your country, including in the United States, and use legal safeguards for this where they are required.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Emails: up to 12 months after the last message.</li>
        <li>Purchase records: for as long as tax and accounting law requires.</li>
        <li>Visit statistics: as totals that do not identify anyone.</li>
      </ul>

      <h2>Cookies</h2>
      <p>Tingle sets no cookies. Paddle’s checkout may use cookies that it needs to take a payment safely.</p>

      <h2>Your rights</h2>
      <p>You can ask us for a copy of your personal data, or ask us to correct it, delete it, limit its use or move it. You can also object to how we use it, or take back a consent you gave. A parent or guardian can ask for a child. Write to <Email />, and we will answer within one month. You can also complain to the data protection authority where you live.</p>

      <h2>Children</h2>
      <p>Tingle is made for children, so we keep what we collect to a minimum. If you think a child has sent us personal data, tell us and we will delete it.</p>

      <h2>Safety</h2>
      <p>The site uses an encrypted connection, and only people who need personal data for their work on Tingle can see it. If a problem puts your data at risk, we will tell you and the authorities as the law requires.</p>

      <h2>Changes</h2>
      <p>If we change this page, we will post the new version here with a new date.</p>
    </Legal>
  );
}
