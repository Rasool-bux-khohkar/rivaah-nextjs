// pages/refund-policy.jsx  (or app/refund-policy/page.jsx for app router)
import React from "react";
import style from "./style.css";

function RefundPolicy() {
  return (
    <section id="refund-policy" className="refund-policy section">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-12">
            <div className="policy-main">
              <div className="title d-flex justify-content-center text-center">
                <h3 className="col-8">Refund &amp; Return Policy – Riwaa Store</h3>
              </div>

              <p style={{ textAlign: "center", marginTop: 8 }}>
                <strong>Effective Date:</strong> August 01, 2025
              </p>

              <p>
                At Riwaa Store, we aim to provide high-quality products and excellent
                customer service. If you are not fully satisfied with your purchase, we
                are here to help.
              </p>

              <ol>
                <li>
                  <strong>Eligibility for Returns</strong>
                  <p style={{ margin: "6px 0 0 0" }}>You may request a return or exchange if:</p>
                  <ul>
                    <li>You receive the wrong product</li>
                    <li>The product is damaged or defective upon delivery</li>
                    <li>The product does not match the description on our website</li>
                  </ul>
                </li>

                <li>
                  <strong>Conditions for Return</strong>
                  <p style={{ margin: "6px 0 0 0" }}>To qualify for a return:</p>
                  <ul>
                    <li>You must contact us within <strong>3 days</strong> of receiving your order</li>
                    <li>The product must be unused, unworn, and in its original packaging</li>
                    <li>You must provide your order number and proof of purchase</li>
                    <li>
                      For damage claims, you must share clear photos or videos of the issue
                      within <strong>24 hours</strong> of delivery
                    </li>
                  </ul>
                </li>

                <li>
                  <strong>Non-Returnable Items</strong>
                  <p style={{ margin: "6px 0 0 0" }}>We do not accept returns for:</p>
                  <ul>
                    <li>Products damaged due to customer misuse</li>
                    <li>Items without original packaging or tags removed</li>
                    <li>Clearance or final sale items</li>
                  </ul>
                </li>

                <li>
                  <strong>Return Process</strong>
                  <ol type="1" style={{ marginTop: 6 }}>
                    <li>
                      Contact our support team via WhatsApp or call at <strong>+92-319-2074685</strong> within 3 days of receiving your order.
                    </li>
                    <li>Provide your order details and the reason for return.</li>
                    <li>Our team will confirm if your product is eligible for return.</li>
                    <li>You will need to send the product back to our provided address.</li>
                    <li>Once we receive and inspect the product, we will process your exchange or refund.</li>
                  </ol>
                </li>

                <li>
                  <strong>Refund Method</strong>
                  <ul>
                    <li style={{ margin: "6px 0 0 0" }}>
                        Since we operate via <strong>Cash on Delivery</strong>, refunds will be issued via <strong>bank
                        transfer, Easypaisa, or JazzCash</strong> after the returned product is received
                        and inspected.
                    </li>
                    <li>Refunds will be processed within <strong>5–7 working days</strong> after product inspection.</li>
                  </ul>
                </li>

                <li>
                  <strong>Exchange Option</strong>
                  <p style={{ margin: "6px 0 0 0" }}>
                    If you prefer, you can exchange your product for another item of equal value instead of a refund.
                  </p>
                </li>

                <li>
                  <strong>Contact Us</strong>
                  <p style={{ margin: "6px 0 0 0" }}>
                    For any return or refund queries, please reach out:
                    <br />
                    <strong>Phone/WhatsApp:</strong>{" "}
                    <a href="tel:+923192074685">+92-319-2074685</a>
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RefundPolicy;
