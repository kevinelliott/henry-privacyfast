export interface PolicyData {
  // Step 1: Business Info
  companyName: string;
  websiteUrl: string;
  contactEmail: string;
  businessAddress: string;
  effectiveDate: string;

  // Step 2: Data Collection
  collectsEmail: boolean;
  collectsName: boolean;
  collectsPhone: boolean;
  collectsAddress: boolean;
  collectsPayment: boolean;
  collectsIP: boolean;
  collectsCookies: boolean;
  collectsUsageData: boolean;
  collectsLocation: boolean;
  collectsDevice: boolean;
  dataCollectionPurpose: string[];

  // Step 3: Third Parties
  usesGoogleAnalytics: boolean;
  usesGoogleAds: boolean;
  usesFacebook: boolean;
  usesStripe: boolean;
  usesMailchimp: boolean;
  usesIntercom: boolean;
  usesSendgrid: boolean;
  usesHotjar: boolean;
  otherThirdParties: string;

  // Step 4: User Settings
  allowsUserAccounts: boolean;
  sellsData: boolean;
  sharesDataForMarketing: boolean;
  retentionPeriod: string;
  childrenUnder13: boolean;
  cookieBanner: boolean;
  doNotTrackHonored: boolean;

  // Step 5: Compliance
  hasGDPR: boolean;
  hasCCPA: boolean;
  hasCalOPPA: boolean;
  dpoEmail: string;
}

export function generatePolicy(data: PolicyData): string {
  const date = data.effectiveDate || new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const site = data.websiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const personalDataList = [
    data.collectsName && "Full name",
    data.collectsEmail && "Email address",
    data.collectsPhone && "Phone number",
    data.collectsAddress && "Postal/billing address",
    data.collectsPayment && "Payment information (processed securely via third-party processor)",
    data.collectsIP && "IP address and approximate location",
    data.collectsCookies && "Cookie identifiers and session tokens",
    data.collectsUsageData && "Usage data (pages visited, time on site, clicks, referral source)",
    data.collectsLocation && "Precise geolocation (when permitted by your device settings)",
    data.collectsDevice && "Device identifiers, browser type, operating system",
  ].filter(Boolean) as string[];

  const purposes = data.dataCollectionPurpose.length > 0
    ? data.dataCollectionPurpose
    : ["Providing and improving our services", "Responding to inquiries and support requests", "Sending transactional communications"];

  const thirdParties: { name: string; purpose: string; link: string }[] = [
    data.usesGoogleAnalytics && { name: "Google Analytics", purpose: "Website traffic analysis and audience insights", link: "https://policies.google.com/privacy" },
    data.usesGoogleAds && { name: "Google Ads / Google Tag Manager", purpose: "Advertising measurement and remarketing", link: "https://policies.google.com/privacy" },
    data.usesFacebook && { name: "Meta (Facebook) Pixel", purpose: "Advertising measurement and audience targeting", link: "https://www.facebook.com/privacy/policy/" },
    data.usesStripe && { name: "Stripe", purpose: "Secure payment processing", link: "https://stripe.com/privacy" },
    data.usesMailchimp && { name: "Mailchimp (Intuit)", purpose: "Email marketing and newsletter management", link: "https://mailchimp.com/legal/privacy/" },
    data.usesIntercom && { name: "Intercom", purpose: "Customer messaging and support chat", link: "https://www.intercom.com/legal/privacy" },
    data.usesSendgrid && { name: "Twilio SendGrid", purpose: "Transactional email delivery", link: "https://www.twilio.com/en-us/legal/privacy" },
    data.usesHotjar && { name: "Hotjar", purpose: "Session recording and heatmaps for UX improvement", link: "https://www.hotjar.com/legal/policies/privacy/" },
    ...(data.otherThirdParties ? data.otherThirdParties.split(",").map(s => ({ name: s.trim(), purpose: "Service provision", link: "#" })) : []),
  ].filter(Boolean) as { name: string; purpose: string; link: string }[];

  let policy = `PRIVACY POLICY

${data.companyName}
Effective Date: ${date}
Website: ${data.websiteUrl}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. INTRODUCTION

${data.companyName} ("we," "us," or "our") operates ${data.websiteUrl} (the "Service"). This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit our website and use our services.

We are committed to protecting your privacy and complying with applicable data protection laws, including the EU General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA/CPRA), and the California Online Privacy Protection Act (CalOPPA).

PLEASE READ THIS PRIVACY POLICY CAREFULLY. By accessing or using our Service, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.

If you have questions or concerns about this policy, contact us at: ${data.contactEmail}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. INFORMATION WE COLLECT

2.1 Personal Information You Provide

We may collect the following categories of personal information that you voluntarily provide:
${personalDataList.length > 0 ? personalDataList.map(i => `  • ${i}`).join("\n") : "  • Contact information you submit through forms or account registration"}

2.2 Information Collected Automatically

When you visit our website, we automatically collect certain information about your device and interaction with our Service, including:
  • Log data (IP address, browser type, operating system, referring URLs, pages visited, timestamps)
  • Cookie data and similar tracking technologies (see Section 6: Cookies)
  • Device information (hardware model, unique device identifiers, mobile network information)

2.3 Lawful Basis for Processing (GDPR)

For users in the European Economic Area (EEA), we process your personal data under the following legal bases:
  • Contractual necessity — to provide services you requested
  • Legitimate interests — to analyze and improve our website performance
  • Consent — where you have given explicit consent (e.g., marketing emails, non-essential cookies)
  • Legal obligation — when required by applicable law

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. HOW WE USE YOUR INFORMATION

We use collected information for the following purposes:
${purposes.map(p => `  • ${p}`).join("\n")}
  • Complying with legal obligations and enforcing our terms
  • Detecting and preventing fraud, abuse, or other harmful activities
  • Communicating about updates, security alerts, and administrative messages

We will not use your personal information for purposes incompatible with those described here without first obtaining your consent.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. HOW WE SHARE YOUR INFORMATION

We do not sell, rent, or trade your personal information to third parties for their own marketing purposes${!data.sellsData ? " and we have no plans to do so" : ""}.

We may share your information in the following limited circumstances:

4.1 Service Providers

We engage trusted third-party service providers who assist in operating our website and providing services. These parties are contractually obligated to use your information only as directed by us:
${thirdParties.length > 0
  ? thirdParties.map(tp => `  • ${tp.name} — ${tp.purpose}\n    Privacy Policy: ${tp.link}`).join("\n\n")
  : "  • No third-party service providers beyond standard web hosting at this time."}

4.2 Business Transfers

If ${data.companyName} is involved in a merger, acquisition, asset sale, or bankruptcy proceeding, your personal information may be transferred as a business asset. We will notify you before your information becomes subject to a different privacy policy.

4.3 Legal Requirements

We may disclose your information if required to do so by law or in good faith belief that such action is necessary to: (a) comply with a legal obligation; (b) protect the rights, property, or safety of ${data.companyName}, our users, or the public; (c) detect, prevent, or address fraud or security issues.

${data.sharesDataForMarketing ? `4.4 Marketing Partners

With your consent, we may share certain information with advertising partners for targeted marketing purposes. You may opt out at any time by contacting us at ${data.contactEmail}.

` : ""}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. DATA RETENTION

We retain your personal information for as long as necessary to provide our services and fulfill the purposes described in this policy, unless a longer retention period is required or permitted by law.

Retention schedule:
  • Account information: ${data.allowsUserAccounts ? `Retained for the duration of your account plus ${data.retentionPeriod || "90 days"} after deletion` : "Not applicable (no user accounts)"}
  • Transaction records: 7 years (tax and legal compliance)
  • Website logs: 12 months
  • Marketing preferences: Until you unsubscribe or request deletion
  • Support communications: 3 years

When personal data is no longer required, we securely delete or anonymize it in accordance with our data retention procedures.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COOKIES AND TRACKING TECHNOLOGIES

6.1 What Are Cookies?

Cookies are small text files stored on your device when you visit a website. We use cookies and similar technologies (web beacons, pixel tags, local storage) to enhance your experience, analyze usage, and${data.usesGoogleAds || data.usesFacebook ? " serve relevant advertising." : " improve our service."}

6.2 Types of Cookies We Use

  • Essential cookies: Required for the website to function. Cannot be disabled.
  • Performance cookies: Collect anonymous data about how you use the site (e.g., ${data.usesGoogleAnalytics ? "Google Analytics" : "analytics tools"}).
  • Functional cookies: Remember your preferences and settings.
${(data.usesGoogleAds || data.usesFacebook) ? "  • Advertising cookies: Used to deliver relevant ads and measure ad performance." : ""}

6.3 Managing Cookies

${data.cookieBanner ? "We display a cookie consent banner when you first visit our site. You may accept all, decline non-essential, or customize your preferences at any time." : "You can control cookies through your browser settings."}

Most browsers allow you to refuse or delete cookies. Note that disabling cookies may affect some website functionality. For more information: www.allaboutcookies.org

6.4 Do Not Track

${data.doNotTrackHonored ? "We respect Do Not Track (DNT) signals. When we detect a DNT signal from your browser, we will not set non-essential tracking cookies or share your browsing activity with analytics providers." : "Our website does not currently respond to Do Not Track (DNT) browser signals, as there is no universally accepted standard for how to respond to DNT requests."}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. YOUR PRIVACY RIGHTS

7.1 Rights for All Users

Regardless of location, you have the right to:
  • Request access to the personal information we hold about you
  • Request correction of inaccurate or incomplete information
  • Request deletion of your personal information (subject to legal retention requirements)
  • Withdraw consent at any time (where processing is based on consent)
  • Opt out of marketing communications at any time

To exercise these rights, contact us at: ${data.contactEmail}
We will respond to your request within 30 days (or sooner, as required by law).

${data.hasGDPR ? `7.2 Rights Under GDPR (EEA Residents)

If you are located in the European Economic Area, you have the following additional rights under the General Data Protection Regulation:

  • Right of access (Article 15): Obtain a copy of your personal data
  • Right to rectification (Article 16): Correct inaccurate data
  • Right to erasure (Article 17): Request deletion ("right to be forgotten")
  • Right to restrict processing (Article 18): Limit how we use your data
  • Right to data portability (Article 20): Receive your data in machine-readable format
  • Right to object (Article 21): Object to processing based on legitimate interests
  • Rights related to automated decision-making (Article 22): Not be subject to purely automated decisions with significant effects

To exercise these rights, contact${data.dpoEmail ? ` our Data Protection Officer at ${data.dpoEmail} or` : ""} us at ${data.contactEmail}.

If you believe we have violated your GDPR rights and we have not resolved your complaint, you have the right to lodge a complaint with your local supervisory authority. A list of EU data protection authorities is available at: https://edpb.europa.eu/about-edpb/about-edpb/members_en

` : ""}${data.hasCCPA ? `7.3 Rights Under CCPA/CPRA (California Residents)

If you are a California resident, you have the following rights under the California Consumer Privacy Act (as amended by CPRA):

  • Right to Know: Request disclosure of the categories and specific pieces of personal information we have collected, the sources, business purposes, and third parties with whom we shared it.
  • Right to Delete: Request deletion of personal information we have collected, subject to certain exceptions.
  • Right to Correct: Request correction of inaccurate personal information.
  • Right to Opt-Out: ${data.sellsData ? "You have the right to opt out of the sale or sharing of your personal information. To opt out, contact us at " + data.contactEmail : "We do not sell or share your personal information for cross-context behavioral advertising purposes."} 
  • Right to Limit Use of Sensitive Personal Information: You have the right to limit our use of sensitive personal information to what is necessary to provide our services.
  • Right to Non-Discrimination: We will not discriminate against you for exercising your CCPA rights.

To exercise your California privacy rights, contact us at: ${data.contactEmail}

We will verify your identity before processing your request. We will respond within 45 days (extendable by another 45 days with notice).

Categories of Personal Information We Collect (CCPA Section 1798.100):
  • Identifiers (name, email, IP address)
  ${data.collectsPayment ? "• Financial information (payment card data, processed via third party)" : ""}
  • Internet or electronic network activity (browsing history, search history, interaction with site)
  ${data.collectsLocation ? "• Geolocation data" : ""}
  • Inferences drawn from other information (preferences, behavior patterns)

` : ""}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. DATA SECURITY

We implement commercially reasonable technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction, including:

  • Encryption of data in transit (TLS/HTTPS)
  • Access controls and authentication requirements
  • Regular security assessments and vulnerability testing
  • Employee training on data protection obligations

However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your personal information, we cannot guarantee absolute security.

In the event of a data breach that is likely to result in risk to your rights and freedoms, we will notify affected individuals and, where required, the relevant supervisory authority within 72 hours of becoming aware of the breach (GDPR Article 33).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. INTERNATIONAL DATA TRANSFERS

${data.companyName} operates from the United States. If you access our Service from outside the United States, your information may be transferred to, stored, and processed in the United States or other countries where our service providers operate.

For transfers from the EEA, United Kingdom, or Switzerland, we rely on:
  • Standard Contractual Clauses (SCCs) approved by the European Commission
  • EU-US Data Privacy Framework (where applicable)
  • Other appropriate safeguards as required by applicable law

By using our Service, you acknowledge that your information may be processed in countries with different data protection laws than your own.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${data.childrenUnder13 ? `10. CHILDREN'S PRIVACY

Our Service is directed to users of all ages, including children. We are fully compliant with the Children's Online Privacy Protection Act (COPPA).

For children under 13:
  • We obtain verifiable parental consent before collecting personal information
  • Parents may review, request deletion, or refuse further collection of their child's information
  • We do not condition participation on disclosing more information than is reasonably necessary
  
To review or delete your child's information, contact: ${data.contactEmail}

` : `10. CHILDREN'S PRIVACY

Our Service is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us at ${data.contactEmail} and we will promptly delete such information from our records.

If we become aware that we have collected personal information from a child under 13 without parental consent, we will take steps to delete that information from our systems.

`}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. LINKS TO THIRD-PARTY WEBSITES

Our Service may contain links to third-party websites, plug-ins, and applications. Clicking on those links may allow third parties to collect or share data about you. We do not control these websites and are not responsible for their privacy practices. We encourage you to read the privacy policy of every website you visit.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. CHANGES TO THIS PRIVACY POLICY

We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of material changes by:
  • Posting the new Privacy Policy on this page with an updated "Effective Date"
  • Sending you an email notification (if we have your email address) at least 30 days before significant changes take effect
  • Displaying a prominent notice on our website

We encourage you to review this Privacy Policy periodically. Your continued use of the Service after the effective date of any changes constitutes acceptance of the updated policy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. CONTACT US

If you have questions, comments, or concerns about this Privacy Policy, or if you wish to exercise any of your privacy rights, please contact us:

${data.companyName}
Email: ${data.contactEmail}
${data.businessAddress ? `Address: ${data.businessAddress}` : ""}
Website: ${data.websiteUrl}

${data.dpoEmail ? `Data Protection Officer: ${data.dpoEmail}\n` : ""}
We are committed to resolving complaints about our collection and use of personal information. EU/EEA residents with unresolved complaints may contact their local supervisory authority.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This Privacy Policy was generated by PrivacyFast (privacyfast.com). It is provided for informational purposes and does not constitute legal advice. Consult a licensed attorney to ensure compliance with applicable laws in your jurisdiction.

Last Updated: ${date}
© ${new Date().getFullYear()} ${data.companyName}. All rights reserved.`;

  return policy;
}
