import { h, nest, p, slot, sub, ul, type DocBlock } from "@/components/pages/legal-document";
import { POLICY, STORE } from "@/data/site";

// Retrorift's organisation policies, copied word for word from the Figma file
// (Return and Exchanges 161:1820, Terms of service 140:1104, Privacy Policy 140:1056).
// The Figma text had [INSERT …] placeholders; they are filled from site.ts so they change in one place.

export const LEGAL_LAST_UPDATED = "November 14, 2026";

const returnPeriod = `${POLICY.returnWindowDays} days`;

export const RETURNS_DOC: DocBlock[] = [
  ul(
    "At Retrorift, we want you to feel confident and satisfied with every purchase. We understand that sometimes an item may not meet your expectations, the wrong size may be selected, or an issue may arise with your order.",
    "This Returns & Exchanges Policy explains the conditions under which you may request a return, exchange, or refund when shopping with Retrorift.",
    "By placing an order with us, you acknowledge this policy, subject to your rights under applicable consumer protection laws.",
  ),
  h("1. Eligibility for Returns"),
  ul(
    nest(
      "Customers may request a return where an item:",
      "Arrives damaged or defective.",
      "Is different from the product ordered.",
      "Does not match its description or agreed specifications.",
      "Is unsuitable for a particular purpose communicated to Retrorift, where applicable consumer protection rights provide a remedy.",
      "Meets other return conditions provided under applicable law.",
    ),
    `For eligible change-of-mind returns, customers must submit their requests within **${returnPeriod}** of receiving their order.`,
    nest(
      "Returned items must generally:",
      "Be unused, unworn, and unwashed.",
      "Be in their original condition.",
      "Have all original tags and labels attached.",
      "Be returned with their original packaging, where applicable.",
      "Be accompanied by proof of purchase or an order confirmation.",
    ),
    "Items that have been worn, washed, altered, damaged through customer use, or returned in an unsuitable condition may not qualify for a change-of-mind return.",
    "These conditions do not limit any rights you may have when an item is defective, unsafe, or otherwise eligible for a statutory remedy.",
  ),
  h("2. Items Not Eligible for Change-of-Mind Returns"),
  ul(
    "For hygiene, safety, and product-condition reasons, certain items may not qualify for change-of-mind returns once opened, worn, or used.",
    nest(
      "These may include:",
      "Undergarments and intimate apparel.",
      "Items marked as final sale or non-returnable, where legally permitted.",
      "Customized or personalized products.",
      "Items damaged or altered after delivery through customer use.",
    ),
    "This exclusion does not apply where a product is defective or where a return, replacement, or refund is required by applicable consumer protection laws.",
  ),
  h("3. Exchange Policy"),
  ul(
    "If you receive an item that does not fit as expected or would prefer a different available size or colour, you may request an exchange, subject to product availability and applicable return conditions.",
    nest(
      "To qualify for an exchange:",
      "The item must meet the applicable return conditions.",
      `The exchange request must be submitted within ${returnPeriod}.`,
      "The requested replacement item must be available.",
      "The original item must be returned in its eligible condition.",
    ),
    "If your preferred size, colour, or replacement item is unavailable, we will contact you to discuss alternative options.",
    "Any price difference between the original item and its replacement will be communicated before the exchange is completed.",
  ),
  h("4. Damaged, Defective, or Incorrect Items"),
  ul(
    "We take care to ensure that every order is properly checked before dispatch.",
    "However, if you receive an item that is damaged, defective, or different from what you ordered, please contact us as soon as reasonably possible.",
    nest(
      "When submitting your complaint, please provide:",
      "Your order number or proof of purchase.",
      "A clear description of the issue.",
      "Photographs or videos showing the affected item, where possible.",
    ),
    "Our team will review your complaint and communicate the appropriate resolution.",
    "Depending on the circumstances and applicable consumer protection laws, the resolution may include a replacement, exchange, repair, or refund.",
    "Where a return is required because of an error on our part or a qualifying product defect, Retrorift will bear the reasonable return costs as required by applicable law.",
  ),
  h("5. How to Request a Return or Exchange"),
  ul(
    "To initiate a return or exchange, follow these steps:",
    "**Step 1: Contact Us**",
    `Send a return or exchange request through ${STORE.email} or the Make a Return form below.`,
    "**Step 2: Provide Your Order Details**",
    "Include your order number, the item you wish to return or exchange, and the reason for your request.",
    "**Step 3: Await Confirmation**",
    "Our team will review your request and provide instructions on how to proceed, including the appropriate return address or delivery arrangements.",
    "**Step 4: Return the Item**",
    "Package the item securely and send it using the approved return arrangement communicated by our team.",
    "**Step 5: Inspection and Resolution**",
    "Once we receive the returned item, we will inspect it where appropriate and communicate the outcome of your request.",
  ),
  slot("faq"),
  slot("make-return"),
  h("6. Refund Policy"),
  ul(
    nest(
      "Refunds may be issued where:",
      "An eligible return has been approved.",
      "A product is defective or damaged and a refund is the appropriate remedy.",
      "An incorrect item has been delivered and a refund is agreed upon or legally required.",
      "An order is cancelled or cannot be fulfilled under circumstances where a refund is due.",
      "A refund is otherwise required by applicable law.",
    ),
    "Approved refunds will generally be processed through the original payment method or another mutually agreed method.",
    "The time required for the refund to reflect in your account may depend on your payment provider or financial institution.",
    "Please note that delivery fees may not be refundable for change-of-mind returns, except where required by applicable law or where the delivery charge relates to an error attributable to Retrorift.",
  ),
];

export const TERMS_DOC: DocBlock[] = [
  p(
    'These Terms of Service ("Terms") govern your access to and use of Retrorift\'s website, online store, products, and related services. By visiting our website, creating an account, placing an order, or otherwise interacting with Retrorift, you agree to be bound by these Terms.',
  ),
  p("If you do not agree with these Terms, please refrain from using our website or services."),
  h("1. Using Retrorift"),
  p(
    "Retrorift is a fashion brand offering clothing, accessories, and other fashion-related products through its online and other sales channels.",
  ),
  p(
    "You may use our website and services only in compliance with these Terms and applicable laws.",
  ),
  p(
    "You are responsible for providing accurate information when interacting with our website, creating an account, or placing an order. You must also ensure that your use of our services does not violate the rights of others or interfere with the operation of our business.",
  ),
  h("2. Customer Accounts"),
  p("Some features of our website may require you to create a customer account."),
  p(
    "When creating an account, you agree to provide accurate and up-to-date information and to maintain the confidentiality of your login credentials.",
  ),
  p(
    "You are responsible for activities carried out through your account and should notify us promptly if you suspect unauthorized access or misuse.",
  ),
  p("You must not:"),
  ul(
    "Create an account using false or misleading information.",
    "Impersonate another person or misrepresent your identity.",
    "Attempt to access another customer's account without authorization.",
    "Share your login credentials in a way that compromises your account security.",
    "Use our website for fraudulent, unlawful, or unauthorized purposes.",
    "Interfere with the security or functionality of our website.",
  ),
  p("We reserve the right to suspend or restrict accounts that violate these Terms."),
  h("3. Products and Product Information"),
  p(
    "We make reasonable efforts to ensure that product descriptions, images, colours, sizes, prices, and other product details displayed on our website are accurate.",
  ),
  p(
    "However, actual product colours and appearances may vary slightly depending on screen settings, lighting conditions, photography, and device displays.",
  ),
  p(
    "Product images are provided for illustrative purposes and may not always represent every minor detail of the physical item.",
  ),
  p(
    "We reserve the right to correct product descriptions, update information, modify product offerings, or discontinue products at any time without prior notice.",
  ),
  h("4. Orders and Purchases"),
  p(
    "When you place an order with Retrorift, you are making a request to purchase the selected products at the prices displayed at checkout.",
  ),
  p(
    "An order is considered accepted once payment has been successfully confirmed and we have provided an order confirmation, subject to any applicable cancellation or refund rights.",
  ),
  p(
    "We reserve the right to decline, cancel, or limit orders where necessary, including in situations involving suspected fraudulent activity, inaccurate pricing, product unavailability, or other exceptional circumstances.",
  ),
  p(
    "If we cancel an order after payment has been received, we will take reasonable steps to arrange a refund through the applicable payment method.",
  ),
  p("You are responsible for reviewing your order details before completing your purchase."),
  h("5. Pricing and Payments"),
  p("All product prices are displayed on our website in the applicable currency."),
  p(
    "Prices may change from time to time. However, changes to product prices will not ordinarily affect orders that have already been confirmed.",
  ),
  p("Payment must be completed using the payment methods made available at checkout."),
  p(
    "Payments may be processed through third-party payment providers, and your transactions may be subject to their respective terms and conditions.",
  ),
  p(
    "Retrorift is not responsible for payment processing failures caused by third-party providers, although we will make reasonable efforts to assist with payment-related enquiries.",
  ),
  p(
    "Any applicable delivery charges, additional fees, or taxes will be communicated during checkout where relevant.",
  ),
  h("6. Shipping and Delivery"),
  p(
    "We aim to process and deliver orders within the estimated timeframes communicated during checkout or through our order confirmation messages.",
  ),
  p(
    "Delivery timelines may vary depending on your location, product availability, logistics arrangements, public holidays, and other circumstances beyond our control.",
  ),
  p("You are responsible for providing accurate delivery information when placing an order."),
  p(
    "Retrorift will not be responsible for delivery delays or failed deliveries resulting from incorrect or incomplete addresses supplied by customers, although we will make reasonable efforts to assist in resolving such issues.",
  ),
  p(
    "Once an order has been handed over to the designated delivery provider, delivery may be subject to the provider's operational procedures and conditions.",
  ),
  h("7. Returns, Exchanges, and Refunds"),
  p(
    "We want you to be satisfied with your purchase. However, returns, exchanges, and refunds are subject to Retrorift's applicable return and exchange policy.",
  ),
  p(
    "Eligibility may depend on the condition of the product, the time elapsed since delivery, the reason for the request, and other conditions communicated in our policy.",
  ),
  p(
    "Products may be ineligible for return or exchange where they have been worn, washed, damaged, altered, or used beyond what is reasonably necessary to inspect them, except where applicable consumer protection laws provide otherwise.",
  ),
  p(
    "Customers may be required to provide proof of purchase and relevant details when submitting a return or exchange request.",
  ),
  p(
    "Refunds, where approved, will generally be processed through the original payment method or another agreed method.",
  ),
  p(
    "Nothing in these Terms limits any consumer rights that cannot legally be excluded or restricted.",
  ),
  h("8. Product Availability and Stock"),
  p("All products displayed on our website are subject to availability."),
  p(
    "We make reasonable efforts to maintain accurate stock information, but occasional discrepancies may occur.",
  ),
  p(
    "If a product becomes unavailable after you have placed an order, we may contact you to discuss available alternatives, a revised fulfilment arrangement, or a refund where appropriate.",
  ),
  p(
    "We reserve the right to limit quantities, discontinue products, or modify our collections without prior notice.",
  ),
  h("9. Preorders and Special Releases"),
  p(
    "Retrorift may occasionally offer products through preorder campaigns, limited releases, or other special purchasing arrangements.",
  ),
  p(
    "Where a product is offered for preorder, the estimated production, availability, or delivery timeframe will be communicated before purchase where applicable.",
  ),
  p(
    "By placing a preorder, you acknowledge that fulfilment may take longer than orders for products currently in stock.",
  ),
  p(
    "We will make reasonable efforts to communicate significant changes affecting preorder fulfilment.",
  ),
  p(
    "If we are unable to fulfil a confirmed preorder, we will contact affected customers and arrange an appropriate resolution, including a refund where applicable.",
  ),
  h("10. Customer Responsibilities and Acceptable Use"),
  p("When using Retrorift's website and services, you agree not to:"),
  ul(
    "Use the website for unlawful or fraudulent activities.",
    "Submit false, misleading, or unauthorized information.",
    "Attempt to gain unauthorized access to our systems or customer accounts.",
    "Upload malicious software or harmful code.",
    "Interfere with website operations, security, or performance.",
    "Copy, reproduce, or distribute website content without permission.",
    "Use automated tools to extract website data or product information without authorization.",
    "Engage in activities that infringe our intellectual property or the rights of others.",
  ),
  p(
    "We reserve the right to restrict access, suspend accounts, or take other appropriate action where these rules are violated.",
  ),
  h("11. Promotions, Discounts, and Special Offers"),
  p(
    "Retrorift may offer promotional campaigns, discount codes, limited-time offers, or special pricing from time to time.",
  ),
  p(
    "Promotional offers may be subject to specific conditions, including validity periods, product exclusions, minimum purchase requirements, and usage limits.",
  ),
  p(
    "Unless expressly stated otherwise, promotional discounts cannot be combined with other offers or exchanged for cash.",
  ),
  p(
    "We reserve the right to modify, suspend, or withdraw promotional offers where necessary, subject to applicable laws and any commitments already made to customers.",
  ),
  h("12. Intellectual Property"),
  p(
    "All intellectual property associated with Retrorift, including its name, logo, branding, website design, product photographs, graphics, text, designs, and other original materials, belongs to Retrorift or its respective licensors.",
  ),
  p(
    "You may access and use these materials for personal, non-commercial purposes in connection with shopping or interacting with our brand.",
  ),
  p(
    "You must not copy, reproduce, modify, distribute, publish, sell, or commercially exploit any of our intellectual property without prior written permission.",
  ),
  p("Nothing in these Terms transfers ownership of Retrorift's intellectual property to you."),
  h("13. User Reviews and Submitted Content"),
  p(
    "If our website allows you to submit reviews, comments, photographs, testimonials, or other content, you remain responsible for the material you provide.",
  ),
  p(
    "By submitting content, you confirm that you have the necessary rights and permissions to share it.",
  ),
  p(
    "You agree not to submit content that is unlawful, misleading, abusive, defamatory, discriminatory, infringing, or otherwise inappropriate.",
  ),
  p(
    "Where you submit content for publication on our website or official platforms, you grant Retrorift a non-exclusive, royalty-free right to display and use that content in connection with the relevant website feature or purpose for which it was submitted, subject to applicable law and any additional consent required.",
  ),
  p("We reserve the right to remove content that violates these Terms or applicable laws."),
  h("14. Third-Party Services and Links"),
  p(
    "Our website may contain links to third-party websites, payment platforms, delivery services, social media platforms, or other external services.",
  ),
  p(
    "These services are operated independently and may have their own terms, conditions, and privacy policies.",
  ),
  p(
    "Retrorift does not control or assume responsibility for the content, availability, security, or practices of third-party services.",
  ),
  p("Your interactions with such services are subject to their respective terms and policies."),
  p("We will make reasonable efforts to respond to enquiries within an appropriate timeframe."),
];

export const PRIVACY_DOC: DocBlock[] = [
  p(
    "At Retrorift, we value your privacy and are committed to protecting the personal information you share with us. Whether you're browsing our collections, placing an order, creating an account, or interacting with our brand, we want you to feel confident that your information is handled responsibly.",
  ),
  p(
    "This Privacy Policy explains the information we collect, how we use and protect it, when we may share it, and the choices available to you when using our website and services.",
  ),
  h("1. Information We Collect"),
  p(
    "Depending on how you interact with Retrorift, we may collect the following categories of information:",
  ),
  sub("Personal and Account Information"),
  p(
    "When you create an account, place an order, or subscribe to our updates, we may collect information such as your full name, email address, phone number, login details, and other information you choose to provide.",
  ),
  sub("Order and Purchase Information"),
  p(
    "When you purchase products from Retrorift, we may collect details relating to your transactions, including the items purchased, order number, order history, purchase date, selected sizes, colours, quantities, and order preferences.",
  ),
  sub("Shipping and Delivery Information"),
  p(
    "To process and deliver your orders, we may collect your delivery address, billing address, contact number, and other information necessary to fulfil your purchase.",
  ),
  sub("Payment Information"),
  p(
    "When you make a purchase, payment information is processed through our third-party payment providers. We may receive transaction references, payment confirmations, and related details, but we do not need to store your complete payment card information ourselves.",
  ),
  sub("Browsing and Usage Information"),
  p(
    "We may collect technical information about how you interact with our website, including pages visited, products viewed, search queries, browsing activity, device type, browser information, IP address, and other usage data.",
  ),
  sub("Communication and Customer Support Information"),
  p(
    "When you contact us through email, social media, our website, or other communication channels, we may collect your name, contact details, messages, enquiries, feedback, and any other information you provide during the interaction.",
  ),
  h("2. How We Use Your Information"),
  p("We use the information we collect to:"),
  ul(
    "Create and manage customer accounts.",
    "Process, confirm, and fulfil orders.",
    "Arrange shipping, delivery, and order tracking.",
    "Process payments, refunds, and exchanges.",
    "Provide customer support and respond to enquiries.",
    "Send order confirmations, delivery updates, and other transactional communications.",
    "Share promotional offers, product launches, collections, and brand updates where permitted.",
    "Understand customer preferences and improve our products and shopping experience.",
    "Monitor website performance and improve functionality.",
    "Detect and prevent fraudulent transactions, security threats, and unauthorized activities.",
    "Comply with applicable legal and regulatory obligations.",
  ),
  p("We do not sell your personal information to third parties."),
  h("3. Orders, Purchases, and Customer Information"),
  p(
    "When you place an order with Retrorift, the information you provide is used to process your purchase and ensure successful delivery.",
  ),
  p(
    "Your order information may include the products selected, sizes, colours, quantities, payment status, and delivery details.",
  ),
  p(
    "We may use this information to manage order fulfilment, handle returns or exchanges, resolve purchase-related issues, and provide relevant customer support.",
  ),
  p(
    "You are responsible for ensuring that the information submitted during checkout is accurate and up to date.",
  ),
  h("4. How We Share Your Information"),
  p(
    "We may share your information with trusted third-party service providers where necessary to operate our business and provide our services.",
  ),
  p("These may include:"),
  ul(
    "Payment processors that facilitate transactions.",
    "Delivery and logistics companies responsible for shipping orders.",
    "Website hosting and maintenance providers.",
    "Email and communication service providers.",
    "Analytics and marketing service providers.",
    "Security and fraud-prevention providers.",
  ),
  p(
    "We may also disclose personal information to government authorities, regulatory bodies, or other relevant parties where required by law or necessary to protect our legal rights.",
  ),
  p(
    "We expect third-party providers handling information on our behalf to use it only for authorized purposes and to apply appropriate safeguards.",
  ),
  h("5. Cookies and Similar Technologies"),
  p(
    "Retrorift may use cookies and similar technologies to improve your browsing and shopping experience.",
  ),
  p("These technologies may help us:"),
  ul(
    "Remember your preferences and shopping activity.",
    "Keep your account sessions active.",
    "Understand how visitors interact with our website.",
    "Improve website functionality and performance.",
    "Provide relevant product recommendations and marketing content.",
  ),
  p(
    "You can manage or disable certain cookies through your browser settings. However, disabling some cookies may affect the functionality of certain website features.",
  ),
  h("6. Marketing and Promotional Communications"),
  p(
    "We may use your contact information to share updates about new collections, product releases, special offers, promotions, and other brand-related announcements.",
  ),
  p("Where required, we will obtain your consent before sending promotional communications."),
  p(
    "You can opt out of marketing emails at any time by using the unsubscribe option included in our messages or contacting us directly.",
  ),
  p(
    "Please note that opting out of promotional communications will not prevent us from sending essential messages relating to your orders, payments, deliveries, or account.",
  ),
  h("7. Data Retention"),
  p(
    "We retain personal information only for as long as reasonably necessary to fulfil the purposes described in this Privacy Policy.",
  ),
  p("This may include retaining information to:"),
  ul(
    "Maintain customer and transaction records.",
    "Complete pending orders and deliveries.",
    "Process returns, refunds, and exchanges.",
    "Respond to customer enquiries and disputes.",
    "Meet legal, accounting, and regulatory requirements.",
    "Prevent fraud and protect our business.",
  ),
  p(
    "When personal information is no longer required, we will take reasonable steps to delete or securely dispose of it, subject to applicable legal retention requirements.",
  ),
  h("8. Your Privacy Choices and Rights"),
  p(
    "Depending on your location and applicable data protection laws, you may have certain rights concerning your personal information, including the right to:",
  ),
  ul(
    "Request access to the personal information we hold about you.",
    "Request corrections to inaccurate or incomplete information.",
    "Request the deletion of your personal information.",
    "Object to or restrict certain types of data processing.",
    "Withdraw consent where processing is based on your consent.",
    "Request a copy of certain personal information.",
    "Opt out of promotional communications.",
  ),
  p(
    "To exercise any of these rights, you can contact us using the details provided in the Contact Us section of this policy.",
  ),
  p("We may need to verify your identity before processing certain requests."),
  h("9. Children's Privacy"),
  p(
    "Retrorift's website and services are intended for a general audience and are not specifically directed at children.",
  ),
  p(
    "We do not knowingly collect personal information from children where such collection is prohibited by applicable law.",
  ),
  p(
    "If we become aware that we have collected personal information from a child without the required consent or legal basis, we will take reasonable steps to address the situation, including deleting the information where appropriate.",
  ),
  h("10. Data Security"),
  p(
    "We take reasonable technical and organizational measures to protect the personal information entrusted to us against unauthorized access, loss, misuse, alteration, or disclosure.",
  ),
  p(
    "These measures may include secure website connections, restricted access to personal information, and the use of trusted third-party service providers.",
  ),
  p(
    "However, no method of transmitting or storing information online can guarantee absolute security. While we work to protect your information, we cannot guarantee that every security risk can be eliminated.",
  ),
  // The policy refers to a "Contact Us section"; this is it, filled from site.ts.
  h("Contact Us"),
  p(`**Email:** ${STORE.email}`),
  p(`**Address:** ${STORE.addressLines.join(" ")}`),
  ...(STORE.website ? [p(`**Website:** ${STORE.website}`)] : []),
  p(
    "We will make reasonable efforts to respond to privacy-related enquiries within an appropriate timeframe.",
  ),
];
