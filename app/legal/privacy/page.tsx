import LegalDocument, { LegalDocumentData } from '@/components/LegalDocument';

export const metadata = {  
title: 'Privacy Architecture & Data Sovereignty — NexVoyage Collective',  
description:  
  'Client privacy, confidential data handling, and data protection standards.',  
};

const document: LegalDocumentData = {  
protocol: 'Protocol 01',  
title: 'Privacy Architecture & Data Sovereignty',  
description:  
  'Stewardship of client data under strict international compliance and discretion standards.',  
effectiveDate: 'June 10, 2026',  
lastUpdated: 'December 21, 2026',  
introduction: [  
  'Privacy is not a policy at NexVoyage Collective; it is our primary architecture. We recognize that for our clientele, data is a vulnerability if not handled with absolute discretion. This document outlines our protocols for the protection of your digital and physical sovereignty.',  
],  
sections: [  
  {  
    heading: '1. Information Acquisition',  
    paragraphs: [  
      'Our public website collects inquiry information needed to respond to travel requests. Sensitive identity, payment, and booking documentation is handled through Fora’s secure systems rather than through our public website.',  
    ],  
    bullets: [  
      'Please do not enter passport numbers, payment card details or other sensitive information in public website forms.',  
    ],  
  },  
  {  
    heading: '2. Secure Execution',  
    paragraphs: [  
      'Client information is shared only through confidential, need-to-know data sharing with partners cleared through our Sanctuary Protocol vetting process.',  
      'Information is disseminated only to partners who require the minimum data necessary for service fulfillment. Your full client profile is not disclosed where it is not needed.',  
    ],  
  },  
  {  
    heading: '3. Data Purging',  
    paragraphs: [  
      'We maintain a lean data footprint. Itineraries and sensitive preference logs are moved to cold storage or permanently erased according to the applicable client retention protocol and operational requirements.',  
    ],  
  },  
  {  
    heading: '4. Client Rights',  
    paragraphs: [  
      'You maintain control over your personal data. Requests for data access, correction, restriction, portability, or deletion are reviewed and prioritized by our privacy team, subject to applicable law and any legal or operational retention requirements.',  
    ],  
  },  
  {  
    heading: '5. Optional website analytics',
    paragraphs: [
      'With your affirmative permission, we use Google Analytics 4 to understand which of our public travel pages receive visits and to improve the website. Google may process cookies, device and browser information, and website interaction data as part of providing analytics.',
      'Our analytics configuration limits page-view reporting to selected public pages and does not include inquiry form fields, booking details, private proposal routes or URL query strings in our configured events. Advertising personalization is disabled.',
      'Analytics is optional. Select Decline to leave it off, or use Analytics preferences on our public travel pages to change your choice. Your choice is stored locally in your browser. Declining analytics does not restrict access to our website or travel services.',
      'For information about how Google processes data, visit policies.google.com/technologies/partner-sites.',
    ],
  },
  {
    heading: '6. Privacy Contact',  
    paragraphs: [  
      'For questions or concerns regarding this Client Privacy Policy or our data-handling practices, contact:',  
      'NexVoyage Collective — Privacy Contact / Data Protection Officer',  
      'Email: privacy@nexvoyagecollective.com',  
    ],  
  },  
],  
closing: 'NexVoyage Collective — Discretion by Design.',  
};

export default function PrivacyPage() {  
return <LegalDocument document={document} />;  
}  
