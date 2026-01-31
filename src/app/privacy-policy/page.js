// pages/privacy-policy.jsx  (or app/privacy-policy/page.jsx for app router)
import React from "react";
import style from "./style.css"

function PrivacyPolicy() {
  return (
    <section id="privacy-policy" className="privacy-policy section">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-12">
            <div className="policy-main">
              <div className="title d-flex justify-content-center text-center">
                <h3 className="col-8">Privacy Policy – Riwaa Store</h3>
              </div>

              <p style={{ textAlign: "center", marginTop: 8 }}>
                <strong>Effective Date:</strong> August 01, 2025
              </p>

              <p>
                At Riwaa Store, your privacy is important to us. This Privacy Policy
                explains how we collect, use, and protect your personal information
                when you shop with us.
              </p>

              <ol>
                <li>
                  <strong>Information We Collect</strong>
                  <p style={{ margin: "6px 0 0 0" }}>When you place an order or contact us, we may collect:</p>
                  <ul>
                    <li>Name and phone number</li>
                    <li>Delivery address</li>
                    <li>Email address (if provided for order updates)</li>
                    <li>Details of your purchased products</li>
                    <li>Browsing behavior and device information for site improvement</li>
                  </ul>
                </li>

                <li>
                  <strong>How We Use Your Information</strong>
                  <p style={{ margin: "6px 0 0 0" }}>We use your information to:</p>
                  <ul>
                    <li>Process and deliver your orders</li>
                    <li>Contact you for order confirmation and delivery updates</li>
                    <li>Provide customer support</li>
                    <li>Improve our website and shopping experience</li>
                    <li>Send you special offers or promotions (if you choose to receive them)</li>
                  </ul>
                </li>

                <li>
                  <strong>Sharing Your Information</strong>
                  <p style={{ margin: "6px 0 0 0" }}>
                    We do not sell or rent your personal information. We may share your details only with:
                  </p>
                  <ul>
                    <li>Delivery partners to ensure your order reaches you</li>
                    <li>Service providers who assist in website management and marketing (if applicable)</li>
                  </ul>
                </li>

                <li>
                  <strong>Data Protection</strong>
                  <p style={{ margin: "6px 0 0 0" }}>
                    We take steps to protect your information from unauthorized access or misuse. Your personal data is stored securely and only accessible to authorized staff.
                  </p>
                </li>

                <li>
                  <strong>Cookies &amp; Tracking</strong>
                  <p style={{ margin: "6px 0 0 0" }}>
                    Our website uses cookies to:
                  </p>
                  <ul>
                    <li>Remember your preferences</li>
                    <li>Improve website performance</li>
                    <li>Show you relevant offers</li>
                  </ul>
                  <p>
                    You can disable cookies in your browser, but some features may not function properly.
                  </p>
                </li>

                <li>
                  <strong>Your Rights</strong>
                  <p style={{ margin: "6px 0 0 0" }}>
                    You may:
                  </p>
                  <ul>
                    <li>Request a copy of the personal information we hold about you</li>
                    <li>Ask us to update or correct your details</li>
                    <li>Request that we delete your personal data (where legally possible)</li>
                  </ul>
                </li>

                <li>
                  <strong>Changes to This Policy</strong>
                  <p style={{ margin: "6px 0 0 0" }}>
                    We may update this Privacy Policy to reflect changes in our practices. The updated version will always be posted here with the revised date.
                  </p>
                </li>

                <li>
                  <strong>Contact Us</strong>
                  <p style={{ margin: "6px 0 0 0" }}>
                    If you have questions about this Privacy Policy or how your data is handled, contact us:
                    <br />
                    <strong>Email:</strong>{" "}
                    <a href="mailto:admin@riwaastore.com">admin@riwaastore.com</a>
                    <br />
                    <strong>Phone:</strong>{" "}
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

export default PrivacyPolicy;
