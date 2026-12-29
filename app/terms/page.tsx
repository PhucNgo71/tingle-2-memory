import Legal, { Email, Price, SellerAddress, SellerName, legalMetadata } from "../../components/Legal";
import { seller } from "../../content/seller";

export const metadata = legalMetadata("Terms", "The terms for playing Tingle and buying Tingle Plus.");

export default function Terms() {
  return (
    <Legal title="Terms" current="/terms">
      <p>Tingle is made and run by <SellerName />, an individual based in {seller.country} (“we”). Tingle is the name of the product. These terms are an agreement between you and <SellerName /> about using tingle.digital and Tingle Plus.</p>
      <p>By using Tingle you agree to these terms. If you do not agree, please do not use it.</p>

      <h2>Children and grown-ups</h2>
      <p>Tingle is a word game for children. A parent or guardian is responsible for a child’s use of it. Only adults may buy Tingle Plus.</p>

      <h2>What is free and what is paid</h2>
      <ul>
        <li><b>Free:</b> the Easy and Medium levels in all 33 cities of Tingle Map, 339 word cards and the class rooms.</li>
        <li><b>Tingle Plus:</b> the Hard level in all 33 cities, 666 more word cards, and the new word cards we add to Plus later. We do not promise a date or a number for new cards.</li>
      </ul>
      <p>Tingle Plus is digital. Nothing is sent by post. You get it right after the payment as a code of 10 letters and numbers.</p>
      <p>The code opens Tingle Plus on up to 10 devices of your family. Please keep it. If you lose it, write to us with the receipt from Paddle.</p>

      <h2>Buying Tingle Plus</h2>
      <p>Tingle Plus costs <Price />, paid once. It is not a subscription and does not renew. Taxes for your country may be added, and you see the full price before you pay.</p>
      <p>Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides customer service for payments and handles returns. <a href="https://www.paddle.com/legal/checkout-buyer-terms">Paddle’s buyer terms</a> also apply to your purchase.</p>
      <p>You can change your mind. See our <a href="/refunds">refund policy</a>.</p>

      <h2>Fair use</h2>
      <p>Your purchase is for your own family. Please do not:</p>
      <ul>
        <li>use Tingle for anything unlawful, or for fraud or spam;</li>
        <li>copy or resell the paid parts, publish your code, or use our pictures, voices or text in another product;</li>
        <li>add harmful code, look for ways around security or payment, or collect content from the site with automated tools.</li>
      </ul>

      <h2>Who owns Tingle</h2>
      <p>We own Tingle or have permission to use everything in it, including the pictures, characters, games, text and name. You get a personal right to use it, and that right cannot be passed on.</p>

      <h2>Changes and interruptions</h2>
      <p>We work to keep Tingle running well, but we cannot promise that it will always be available or free of errors. Progress is saved only in your browser, so it can be lost if you clear your browser or change device.</p>
      <p>If we ever close the paid part of Tingle, we will say so on this site at least 30 days before.</p>

      <h2>Ending access</h2>
      <p>We may pause or end access if someone seriously or repeatedly breaks these terms, does not pay, or puts the security of Tingle or other people at risk.</p>

      <h2>Our responsibility</h2>
      <p>Tingle helps children practise English words. It does not replace a teacher, and we do not promise a certain result. As far as the law allows, our total responsibility to you is limited to the amount you paid for Tingle Plus. Nothing here limits rights that the law does not allow to be limited.</p>

      <h2>Law</h2>
      <p>These terms follow the laws of {seller.country}. You keep every consumer right you have in the country where you live.</p>

      <h2>Changes to these terms</h2>
      <p>If we change these terms, we will post the new version here with a new date. A change does not take away what you have already paid for.</p>

      <h2>Contact</h2>
      <p><SellerName /><br /><SellerAddress /><br /><Email /></p>
    </Legal>
  );
}
