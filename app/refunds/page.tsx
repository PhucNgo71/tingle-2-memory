import Legal, { Email, legalMetadata } from "../../components/Legal";

export const metadata = legalMetadata("Refunds", "You can get your money back for Tingle Plus within 30 days.");

export default function Refunds() {
  return (
    <Legal title="Refunds" current="/refunds">
      <p>You can get a full refund for Tingle Plus within <b>30 days</b> of the day you bought it. You do not need to give a reason.</p>

      <h2>How to ask</h2>
      <ul>
        <li>Go to <a href="https://paddle.net">paddle.net</a>, find your purchase and ask for a refund. Paddle sells Tingle Plus for us and sends the money back.</li>
        <li>Or write to us at <Email /> with the email address you used to buy, and we will help.</li>
      </ul>

      <h2>What happens next</h2>
      <p>The money goes back to the way you paid. How long it takes to arrive depends on your bank or card. After the refund, the code stops working and the Plus part closes. The free part of Tingle stays open.</p>

      <h2>Your legal rights</h2>
      <p>This policy adds to the rights you have by law in your country. It does not replace them.</p>
    </Legal>
  );
}
