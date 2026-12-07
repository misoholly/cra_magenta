/* CRA Hub – English content.
 * Links inside content use href="@section/page" and are turned into routes by app.js.
 * Text marked [placeholder] must be replaced with real internal contacts and processes.
 */
window.CRA = window.CRA || { content: {} };
window.CRA.content = window.CRA.content || {};

window.CRA.content.en = {
  ui: {
    langName: 'English',
    strip: 'Internal · Slovak Telekom · T-Mobile Czech Republic',
    siteName: 'CRA Hub',
    siteSub: 'Cyber Resilience Act guidance for employees',
    skip: 'Skip to content',
    searchLabel: 'Search',
    searchPlaceholder: 'Search the CRA Hub',
    menu: 'Menu',
    home: 'Home',
    breadcrumb: 'Breadcrumb',
    inThisSection: 'In this section',
    lastUpdated: 'Last updated',
    latestUpdate: 'Latest update',
    allNews: 'All news',
    readMore: 'More about dates',
    statusApplies: 'Applies',
    statusUpcoming: 'In {n} days',
    searchTitle: 'Search',
    searchEmpty: 'Type a word or phrase, for example “router”, “24 hours” or “importer”.',
    searchNone: 'No results for “{q}”. Try a shorter or different word.',
    searchCount: '{n} results for “{q}”',
    notFoundTitle: 'Page not found',
    notFoundText: 'The page you are looking for does not exist or has moved.',
    prototype: '<strong>Prototype.</strong> Internal, non-binding guidance. Contacts and processes marked [placeholder] are examples. <a href="@about">About this hub</a>'
  },

  footer: {
    tagline: 'Cyber Resilience Act guidance for Slovak Telekom and T-Mobile Czech Republic employees.',
    disclaimer: 'Non-binding internal guidance. The text of Regulation (EU) 2024/2847 and decisions of the competent authorities take precedence.',
    sectionsTitle: 'Sections',
    linksTitle: 'Useful links',
    links: [
      { label: 'Contacts', href: 'contact' },
      { label: 'About this hub', href: 'about' },
      { label: 'Glossary', href: 'guidance/glossary' },
      { label: 'Official resources', href: 'guidance/resources' },
      { label: 'CRA text on EUR-Lex', href: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj', external: true }
    ],
    bottom: 'Internal prototype for Slovak Telekom and T-Mobile Czech Republic employees',
    version: 'Prototype v0.1'
  },

  home: {
    eyebrow: 'Regulation (EU) 2024/2847',
    title: 'Cyber Resilience Act (CRA)',
    text: 'Practical guidance for Slovak Telekom and T-Mobile Czech Republic employees: does the CRA apply to your product, what is Telekom’s role, and what to do when a vulnerability is exploited.',
    ctas: [
      { label: 'Check if the CRA applies', href: 'tools/scope-check' },
      { label: 'Find Telekom’s role', href: 'tools/role-finder' },
      { label: 'Reporting deadlines', href: 'reporting/deadlines' }
    ],
    startTitle: 'Getting started',
    startText: 'Five questions to answer for every product you work on.',
    reportTitle: 'Do you need to report something?',
    reportText: 'Since 11 September 2026, manufacturers must report actively exploited vulnerabilities and severe incidents within 24 hours.',
    reportTiles: [
      { kicker: 'Urgent', title: 'Exploited vulnerability or severe incident', text: 'Contact Product Security (PSIRT) now and follow the internal process.', href: '@reporting/internal-process' },
      { title: 'Calculate reporting deadlines', text: 'Enter when you became aware and get the 24 h, 72 h and final report deadlines.', href: '@reporting/deadlines' },
      { title: 'CRA or NIS2?', text: 'One event can trigger two separate reports. Find out which apply.', href: '@reporting/cra-and-nis2' },
      { title: 'Non-compliant third-party product', text: 'What to do if a product we sell does not meet the CRA.', href: '@market-surveillance/non-compliant-products' }
    ],
    rolesTitle: 'Choose your role',
    rolesText: 'Obligations depend on whether Telekom is the manufacturer, importer or distributor of a product. One company can hold several roles.',
    datesTitle: 'Key dates and current status',
    datesText: 'The CRA applies in stages. Reporting obligations already apply to products on the market.',
    toolsTitle: 'Interactive tools',
    toolsText: 'Answer a few questions to get a first assessment. Always confirm the result with the CRA Compliance Office.',
    guidanceTitle: 'Guidance and resources',
    guidanceText: 'Official sources, news and definitions.',
    guidanceTiles: [
      { title: 'News and updates', text: 'Internal news on CRA implementation at Telekom.', href: '@guidance/news' },
      { title: 'Official resources', text: 'Legal text, European Commission and ENISA guidance, national authorities.', href: '@guidance/resources' },
      { title: 'Glossary', text: 'Short definitions of CRA terms.', href: '@guidance/glossary' }
    ],
    contactTitle: 'Find the right contact',
    contactText: 'Who to ask inside Slovak Telekom and T-Mobile CZ.',
    contactTiles: [
      { title: 'CRA Compliance Office', text: 'Scope, roles, conformity and documentation questions.', href: '@contact' },
      { title: 'Product Security (PSIRT)', text: '24/7 for vulnerabilities and incidents in our products.', href: '@contact' },
      { title: 'Authorities', text: 'NBÚ / SK-CERT in Slovakia, NÚKIB in Czechia, ENISA.', href: '@market-surveillance/authorities' }
    ]
  },

  dates: [
    { date: '2024-12-10', label: 'The CRA enters into force.' },
    { date: '2026-06-11', label: 'Rules on notifying conformity assessment bodies (Chapter IV) apply.' },
    { date: '2026-09-11', label: 'Reporting of actively exploited vulnerabilities and severe incidents (Article 14) applies – also to products already on the market.' },
    { date: '2027-12-11', label: 'All other obligations apply: essential requirements, conformity assessment, CE marking.' }
  ],

  news: [
    { date: '2026-12-07', title: 'CRA Hub prototype open for feedback', text: 'The first version of the internal CRA guidance portal is available in English and Slovak. Send feedback to the CRA Compliance Office.' },
    { date: '2026-11-20', title: 'One year to go: Telekom-branded devices', text: 'Products we sell under our own brand must carry the CE marking under the CRA from 11 December 2027. Product owners should check supplier contracts now.' },
    { date: '2026-09-11', title: 'CRA reporting obligations now apply', text: 'Actively exploited vulnerabilities and severe incidents in our products must be reported within 24 hours. The internal PSIRT process is in place.' },
    { date: '2026-06-11', title: 'Notified bodies: rules now apply', text: 'Member States can now notify conformity assessment bodies. Products in important class II will need one.' }
  ],

  sections: [
    {
      id: 'getting-started', title: 'Getting started', updated: '2026-12-07',
      intro: 'Find out whether the CRA applies to your product, what role Telekom plays, which category the product is in and which dates matter.',
      chooseTitle: 'Choose a task',
      extra: '<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p><p>Record your reasoning for every product (scope, role, category) in the product file and share it with the CRA Compliance Office. Market surveillance authorities may ask how we reached our conclusion.</p></div>'
    },
    {
      id: 'obligations', title: 'Obligations by role', updated: '2026-12-07',
      intro: 'The CRA assigns obligations to economic operators. Telekom can be a manufacturer for one product and a distributor for another.',
      chooseTitle: 'Choose your role',
      extra: '<div class="callout"><p class="callout-title">Roles can change</p><p>A distributor or importer becomes the manufacturer when it sells a product under its own name or trademark, or substantially modifies it. Use the <a href="@tools/role-finder">role finder</a> if you are unsure.</p></div>'
    },
    {
      id: 'conformity', title: 'Product and conformity', updated: '2026-12-07',
      intro: 'How to design, document and prove that a product meets the CRA – before and after it is placed on the market.',
      chooseTitle: 'Product lifecycle'
    },
    {
      id: 'reporting', title: 'Reporting', updated: '2026-12-07',
      intro: 'Manufacturers must report actively exploited vulnerabilities and severe incidents. Find out when to report, how to do it at Telekom and which deadlines apply.',
      chooseTitle: 'Choose the correct route',
      extra: '<div class="callout warn"><p class="callout-title">Something is happening right now?</p><p>Do not wait. Contact Product Security (PSIRT) immediately: <strong>psirt@telekom.example</strong> · hotline <strong>+421 2 0000 0000</strong> / <strong>+420 2 0000 0000</strong> [placeholder]. The 24-hour clock starts when Telekom becomes aware.</p></div>'
    },
    {
      id: 'market-surveillance', title: 'Market surveillance', updated: '2026-12-07',
      intro: 'National authorities check that products on the market meet the CRA. Find out who they are, what they can ask for and how Telekom responds.',
      chooseTitle: 'What do you need to do?'
    },
    {
      id: 'guidance', title: 'Guidance and updates', updated: '2026-12-07',
      intro: 'News, official guidance, legal texts and definitions.',
      chooseTitle: 'Resources',
      extra: '<div class="callout"><p class="callout-title">Which source wins?</p><p>The Regulation itself is binding. Commission implementing and delegated acts are binding once published. Commission and ENISA guidance, national authority guidance and this hub are non-binding explanations.</p></div>'
    },
    { id: 'tools', title: 'Tools', nav: false, intro: '' }
  ],

  pages: [
    // ---------------- Getting started ----------------
    {
      id: 'getting-started/scope', section: 'getting-started', updated: '2026-12-07',
      title: 'Does the CRA apply to my product?',
      summary: 'The CRA covers products with digital elements that connect to a device or network and are made available on the EU market.',
      keywords: 'scope product with digital elements PDE connection software hardware SaaS exclusions',
      body: `
<p>Use the <a href="@tools/scope-check">scope check</a> for a guided answer. The CRA applies when <strong>all three</strong> conditions are met:</p>
<ol class="steps">
  <li><strong>It is a product with digital elements</strong>Software or hardware, including its remote data processing solutions, and software or hardware components placed on the market separately.</li>
  <li><strong>It has a data connection</strong>Its intended purpose or reasonably foreseeable use includes a direct or indirect, logical or physical data connection to a device or network – Wi-Fi, Ethernet, Bluetooth, USB, mobile network, or via another device.</li>
  <li><strong>It is made available on the EU market</strong>Supplied for distribution or use in the course of a commercial activity – sold, rented or given away for free.</li>
</ol>
<h2>What is outside the scope</h2>
<ul>
  <li>Products covered by sector rules: medical and in-vitro diagnostic devices, motor vehicles, civil aviation and marine equipment.</li>
  <li>Products developed exclusively for national security or defence, or to process classified information.</li>
  <li>Spare parts made to identical specifications to replace components of a product.</li>
  <li>Pure services, such as cloud services (SaaS), unless they are the <em>remote data processing solution</em> of a product – for example the cloud backend without which a router app cannot work.</li>
  <li>Free and open-source software that is not monetised (non-commercial).</li>
</ul>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p>
<p>Typical in-scope products: Telekom-branded routers, modems and set-top boxes, our customer apps, smart home devices and phones we sell. Our telecom <em>services</em> are generally not in CRA scope, but they are covered by NIS2. See <a href="@obligations/telekom-portfolio">Telekom products and roles</a>.</p>
<p>Supplying a product to another legal entity – including another Deutsche Telekom group company – can count as making it available on the market.</p></div>
`
    },
    {
      id: 'getting-started/roles', section: 'getting-started', updated: '2026-12-07',
      title: 'What is Telekom’s role?',
      summary: 'Manufacturer, importer, distributor or just a user – the role decides the obligations.',
      keywords: 'role economic operator manufacturer importer distributor user own brand white label',
      body: `
<p>Use the <a href="@tools/role-finder">role finder</a> for a guided answer. In short:</p>
<div class="table-scroll"><table>
<thead><tr><th>Role</th><th>When Telekom has this role</th><th>Main obligations</th></tr></thead>
<tbody>
<tr><td><a href="@obligations/manufacturers">Manufacturer</a></td><td>We develop the product, have it developed, or market it under a Telekom name or trademark. Also after a substantial modification.</td><td>Full: security by design, conformity assessment, CE marking, vulnerability handling, reporting.</td></tr>
<tr><td><a href="@obligations/importers">Importer</a></td><td>We are first to place a product of a non-EU manufacturer on the EU market under its brand.</td><td>Check the manufacturer did its job, add our contact details, keep documents.</td></tr>
<tr><td><a href="@obligations/distributors">Distributor</a></td><td>We sell a product we bought within the EU, under the manufacturer’s brand.</td><td>Due-care checks, stop selling non-compliant products, pass on information.</td></tr>
<tr><td>User</td><td>We only use the product ourselves (e.g. core network equipment, office IT).</td><td>No CRA obligations – but use the CRA in procurement and apply NIS2.</td></tr>
</tbody></table></div>
<div class="callout"><p class="callout-title">Own brand = manufacturer</p><p>A router built by an ODM but sold in a Telekom box with a Telekom name makes Telekom the manufacturer, with all obligations.</p></div>
`
    },
    {
      id: 'getting-started/categories', section: 'getting-started', updated: '2026-12-07',
      title: 'Which product category applies?',
      summary: 'Default, important class I, important class II or critical – the category decides the conformity assessment route.',
      keywords: 'category important class I class II critical Annex III Annex IV router modem firewall smartcard',
      body: `
<p>Most products are in the <strong>default</strong> category. Products whose core functionality is listed in Annex III or IV of the CRA are <strong>important</strong> or <strong>critical</strong> and need a stricter conformity assessment.</p>
<div class="table-scroll"><table>
<thead><tr><th>Category</th><th>Examples (core functionality)</th><th>Conformity assessment</th></tr></thead>
<tbody>
<tr><td><span class="badge default">Default</span></td><td>Set-top boxes, smart TVs, mobile apps, printers, games, most IoT</td><td>Self-assessment (module A) possible</td></tr>
<tr><td><span class="badge class1">Important class I</span></td><td><strong>Routers, modems for internet connection, switches</strong>; VPN products; network management systems; SIEM; operating systems; browsers; password managers; anti-malware; identity and access management; boot managers; PKI software; network interfaces; smart home security devices (locks, cameras, alarms, baby monitors); smart home assistants; connected toys; health or children’s wearables; security-relevant microprocessors and microcontrollers</td><td>Module A only with full use of harmonised standards, common specifications or EU certification; otherwise notified body</td></tr>
<tr><td><span class="badge class2">Important class II</span></td><td>Firewalls, intrusion detection and prevention systems; hypervisors and container runtimes; tamper-resistant microprocessors and microcontrollers</td><td>Notified body (module B+C or H) or EU certification</td></tr>
<tr><td><span class="badge critical">Critical</span></td><td>Hardware security boxes, smart meter gateways, smartcards and secure elements</td><td>EU cybersecurity certification where required by a delegated act; otherwise as class II</td></tr>
</tbody></table></div>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p><p>Our Telekom-branded home routers and modems are <strong>important class I</strong> products. Plan for harmonised standards or a notified body early – capacity at notified bodies is expected to be limited before December 2027.</p></div>
<p>The Commission sets out the technical description of these categories in an implementing act. Check the <a href="@guidance/resources">official resources</a> for the latest version.</p>
`
    },
    {
      id: 'getting-started/dates', section: 'getting-started', updated: '2026-12-07',
      title: 'Which dates apply?',
      summary: 'The CRA applies in stages between 2024 and 2027.',
      keywords: 'dates deadlines timeline 2027 2026 transition',
      body: `
<div class="table-scroll"><table>
<thead><tr><th>Date</th><th>What applies</th></tr></thead>
<tbody>
<tr><td>10 December 2024</td><td>The CRA enters into force.</td></tr>
<tr><td>11 June 2026</td><td>Rules on notifying conformity assessment bodies (Chapter IV).</td></tr>
<tr><td><strong>11 September 2026</strong></td><td><strong>Reporting obligations (Article 14)</strong> for actively exploited vulnerabilities and severe incidents.</td></tr>
<tr><td><strong>11 December 2027</strong></td><td>All other obligations: essential requirements, conformity assessment, EU declaration of conformity, CE marking.</td></tr>
</tbody></table></div>
<h2>Products already on the market</h2>
<ul>
  <li>Reporting obligations apply to <strong>all</strong> in-scope products, including those placed on the market before 11 December 2027.</li>
  <li>Other obligations apply to products placed on the market before 11 December 2027 only if they are substantially modified after that date.</li>
  <li>Each individual unit placed on the market from 11 December 2027 must comply – a model launched earlier does not get a pass for new deliveries.</li>
</ul>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p><p>Device stock delivered to us before 11 December 2027 but sold to customers later: check with the CRA Compliance Office whether the units were already placed on the market.</p></div>
`
    },
    {
      id: 'getting-started/related-legislation', section: 'getting-started', updated: '2026-12-07',
      title: 'Which other laws interact with the CRA?',
      summary: 'NIS2, the Radio Equipment Directive, GDPR, the AI Act and product liability rules overlap with the CRA.',
      keywords: 'NIS2 RED radio equipment directive GDPR AI Act product liability cybersecurity act EUCC',
      body: `
<dl>
  <dt>NIS2 Directive (EU) 2022/2555</dt>
  <dd>Applies to Telekom as an operator of electronic communications networks and services. Covers our services and internal systems; CRA covers the products we place on the market. Slovak transposition: Act No. 69/2018 Coll. on Cybersecurity, as amended; Czech transposition: the Cybersecurity Act. See <a href="@reporting/cra-and-nis2">CRA or NIS2?</a></dd>
  <dt>Radio Equipment Directive – Delegated Regulation (EU) 2022/30</dt>
  <dd>Cybersecurity requirements for internet-connected radio equipment (e.g. Wi-Fi routers, phones) since 1 August 2025. It is expected to be replaced by the CRA requirements once the CRA fully applies – check the latest status.</dd>
  <dt>Cybersecurity Act (EU) 2019/881</dt>
  <dd>EU cybersecurity certification schemes (e.g. EUCC). Certificates can be used to show conformity with the CRA.</dd>
  <dt>GDPR (EU) 2016/679</dt>
  <dd>CRA security requirements support the GDPR’s security of processing, but do not replace it.</dd>
  <dt>AI Act (EU) 2024/1689</dt>
  <dd>High-risk AI systems that meet the CRA essential requirements are deemed to meet the AI Act’s cybersecurity requirements.</dd>
  <dt>Product Liability Directive (EU) 2024/2853</dt>
  <dd>Software is a product. Missing security updates can make a product defective.</dd>
  <dt>General Product Safety Regulation (EU) 2023/988</dt>
  <dd>Covers safety risks of consumer products, including those caused by cybersecurity weaknesses.</dd>
</dl>
`
    },

    // ---------------- Obligations ----------------
    {
      id: 'obligations/manufacturers', section: 'obligations', updated: '2026-12-07',
      title: 'Manufacturer',
      summary: 'Plan security from design, prove conformity, support the product and report.',
      keywords: 'manufacturer obligations article 13 SBOM support period documentation due diligence',
      body: `
<p>A manufacturer develops or manufactures a product, or has it designed or manufactured, and markets it under its own name or trademark.</p>
<h2>Before placing the product on the market</h2>
<ul>
  <li>Design, develop and produce it in line with the <a href="@conformity/security-requirements">essential cybersecurity requirements</a>.</li>
  <li>Carry out and document a <a href="@conformity/risk-and-documentation">cybersecurity risk assessment</a> and keep it up to date.</li>
  <li>Exercise due diligence on third-party components, including open source.</li>
  <li>Determine the <a href="@conformity/support-and-updates">support period</a> and state its end date.</li>
  <li>Draw up technical documentation, run the <a href="@conformity/conformity-assessment">conformity assessment</a>, issue the <a href="@conformity/declaration-and-ce">EU declaration of conformity</a> and affix the CE marking.</li>
  <li>Provide user information and instructions (Annex II), including a single point of contact for vulnerabilities.</li>
</ul>
<h2>After placing it on the market</h2>
<ul>
  <li>Handle vulnerabilities effectively for the whole support period: SBOM, testing, free security updates, coordinated vulnerability disclosure.</li>
  <li><a href="@reporting">Report</a> actively exploited vulnerabilities and severe incidents.</li>
  <li>Report vulnerabilities found in integrated components to whoever maintains them.</li>
  <li>Keep technical documentation and the declaration for 10 years or the support period, whichever is longer.</li>
  <li>Take corrective action if the product is non-compliant and cooperate with authorities.</li>
</ul>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p>
<p>For own-brand devices from ODM suppliers, the supplier contract must give us: technical documentation, SBOM, vulnerability notifications within agreed hours, security updates for the whole support period, and support for conformity assessment. Use the CRA contract clauses from Procurement [placeholder].</p></div>
`
    },
    {
      id: 'obligations/importers', section: 'obligations', updated: '2026-12-07',
      title: 'Importer',
      summary: 'Check non-EU products before placing them on the EU market.',
      keywords: 'importer obligations article 19 non-EU',
      body: `
<p>An importer places on the EU market a product bearing the name or trademark of a manufacturer established outside the EU.</p>
<h2>Before placing the product on the market, check that</h2>
<ul>
  <li>the manufacturer carried out the conformity assessment and drew up technical documentation;</li>
  <li>the product bears the CE marking and comes with the EU declaration of conformity (or simplified version) and instructions;</li>
  <li>the manufacturer’s contact details and the point of contact for vulnerabilities are provided.</li>
</ul>
<h2>Also</h2>
<ul>
  <li>Indicate Telekom’s name, trademark and postal/electronic address on the product, packaging or accompanying document.</li>
  <li>Do not place a product on the market if you believe it does not comply – inform the manufacturer and, where there is a significant cybersecurity risk, the market surveillance authority.</li>
  <li>Inform the manufacturer without undue delay when you learn of a vulnerability.</li>
  <li>Keep a copy of the EU declaration of conformity for 10 years or the support period, whichever is longer.</li>
</ul>
<div class="callout"><p class="callout-title">Own brand?</p><p>If we sell it under a Telekom name, we are not the importer but the <a href="@obligations/manufacturers">manufacturer</a>.</p></div>
`
    },
    {
      id: 'obligations/distributors', section: 'obligations', updated: '2026-12-07',
      title: 'Distributor',
      summary: 'Due-care checks before selling, and knowing when to stop.',
      keywords: 'distributor obligations article 20 shop e-shop retail phones',
      body: `
<p>A distributor makes a product available on the market without being its manufacturer or importer – typically our shops, e-shop and business sales selling third-party brands.</p>
<h2>Before making a product available, check that</h2>
<ul>
  <li>it bears the CE marking (from 11 December 2027);</li>
  <li>it comes with the EU declaration of conformity (or simplified version), information and instructions in a language customers understand;</li>
  <li>the manufacturer and importer have provided their names and contact details.</li>
</ul>
<h2>Stop and inform</h2>
<ul>
  <li>Do not sell a product you believe is non-compliant. Inform the manufacturer and, if there is a significant risk, the market surveillance authority.</li>
  <li>Inform the manufacturer without undue delay when you learn of a vulnerability.</li>
  <li>If the manufacturer has ceased operations and cannot meet its obligations, inform the authority and, where possible, users.</li>
</ul>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p><p>Category management checks CE marking and documentation at product onboarding. Shop and e-shop staff: if you notice missing markings or documents, contact the CRA Compliance Office – see <a href="@market-surveillance/non-compliant-products">non-compliant products</a>.</p></div>
`
    },
    {
      id: 'obligations/authorised-representatives', section: 'obligations', updated: '2026-12-07',
      title: 'Authorised representative',
      summary: 'Acts for a manufacturer under a written mandate.',
      keywords: 'authorised representative mandate',
      body: `
<p>A manufacturer can appoint an authorised representative in the EU by written mandate. The representative can, for example:</p>
<ul>
  <li>keep the EU declaration of conformity and technical documentation available to authorities for 10 years or the support period;</li>
  <li>provide authorities with information and documentation on request;</li>
  <li>cooperate with authorities on corrective action.</li>
</ul>
<p>The manufacturer cannot delegate its design obligations (essential requirements) or drawing up the technical documentation.</p>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p><p>Telekom does not normally act as an authorised representative. If a supplier asks us to, involve Legal &amp; Regulatory Affairs before signing.</p></div>
`
    },
    {
      id: 'obligations/open-source', section: 'obligations', updated: '2026-12-07',
      title: 'Open source',
      summary: 'Using open-source components and the open-source steward regime.',
      keywords: 'open source FOSS steward component due diligence',
      body: `
<h2>Open source in our products</h2>
<p>When Telekom integrates open-source components into a product, Telekom as manufacturer is responsible for the whole product. You must:</p>
<ul>
  <li>exercise due diligence when choosing components (maintenance, known vulnerabilities, licence);</li>
  <li>list them in the SBOM and monitor their vulnerabilities;</li>
  <li>report vulnerabilities you find to the maintainers and share fixes where possible.</li>
</ul>
<h2>Open-source stewards</h2>
<p>Organisations that systematically support open-source software intended for commercial use (e.g. foundations) are <em>open-source stewards</em>. They have a light regime: a cybersecurity policy, cooperation with authorities and reporting to the extent they are involved. They cannot be fined.</p>
<h2>Not covered</h2>
<p>Non-commercial open-source development, including contributions by Telekom engineers to projects we do not monetise, is outside the CRA.</p>
`
    },
    {
      id: 'obligations/telekom-portfolio', section: 'obligations', updated: '2026-12-07',
      title: 'Telekom products and roles',
      summary: 'Indicative roles and categories for typical Slovak Telekom and T-Mobile CZ products.',
      keywords: 'telekom portfolio router set-top box app smartphone smart home firewall business',
      body: `
<p>The table gives a first orientation. Every product must be assessed individually – use the <a href="@tools/scope-check">scope check</a> and <a href="@tools/role-finder">role finder</a> and confirm with the CRA Compliance Office.</p>
<div class="table-scroll"><table>
<thead><tr><th>Product type</th><th>Likely role</th><th>Likely category</th><th>Note</th></tr></thead>
<tbody>
<tr><td>Telekom-branded home router / modem (from ODM)</td><td>Manufacturer</td><td><span class="badge class1">Class I</span></td><td>Own brand. Harmonised standards or notified body.</td></tr>
<tr><td>Telekom-branded TV set-top box</td><td>Manufacturer</td><td><span class="badge default">Default</span></td><td>Check whether it also acts as a router or smart home hub.</td></tr>
<tr><td>Customer apps (self-care, TV, smart home)</td><td>Manufacturer</td><td><span class="badge default">Default</span></td><td>Backend may be a remote data processing solution and in scope with the app.</td></tr>
<tr><td>Third-party phones, tablets, wearables</td><td>Distributor (importer if bought directly from non-EU manufacturer)</td><td>Varies</td><td>Children’s or health wearables are class I.</td></tr>
<tr><td>Smart home devices (cameras, door locks, alarms)</td><td>Distributor / importer, or manufacturer if own brand</td><td><span class="badge class1">Class I</span></td><td>Security functions put them in class I.</td></tr>
<tr><td>Security appliances for business customers (firewalls)</td><td>Distributor, or manufacturer if own brand</td><td><span class="badge class2">Class II</span></td><td>Managed services built on them are services (NIS2).</td></tr>
<tr><td>VPN clients for business customers</td><td>Distributor, or manufacturer if own brand</td><td><span class="badge class1">Class I</span></td><td></td></tr>
<tr><td>SIM cards / eSIM</td><td>To be assessed</td><td><span class="badge critical">Critical?</span></td><td>Smartcards and secure elements are listed as critical. Legal assessment pending [placeholder].</td></tr>
<tr><td>Core network and IT used only internally</td><td>User</td><td>–</td><td>No CRA obligations; NIS2 applies. Require CRA compliance from suppliers.</td></tr>
<tr><td>Pure telecom and cloud services</td><td>Out of CRA scope</td><td>–</td><td>NIS2 applies.</td></tr>
</tbody></table></div>
<div class="callout warn"><p class="callout-title">Indicative only</p><p>This table is an example for the prototype and has not been legally reviewed.</p></div>
`
    },

    // ---------------- Product and conformity ----------------
    {
      id: 'conformity/security-requirements', section: 'conformity', updated: '2026-12-07',
      title: 'Essential cybersecurity requirements',
      summary: 'What a product and the manufacturer’s vulnerability handling must achieve (Annex I).',
      keywords: 'essential requirements Annex I secure by default updates encryption attack surface SBOM vulnerability handling',
      body: `
<h2>Product properties (Annex I, Part I)</h2>
<p>Based on the risk assessment, a product must:</p>
<ul>
  <li>be placed on the market without known exploitable vulnerabilities;</li>
  <li>have a secure-by-default configuration, with the option to reset to the original state;</li>
  <li>allow vulnerabilities to be fixed through security updates – automatic by default where appropriate, with an opt-out;</li>
  <li>protect against unauthorised access (authentication, identity and access management) and report possible unauthorised access;</li>
  <li>protect the confidentiality of data, for example with state-of-the-art encryption;</li>
  <li>protect the integrity of data, commands, programs and configuration;</li>
  <li>process only data that is necessary (data minimisation);</li>
  <li>protect the availability of essential functions, including resilience against denial-of-service attacks;</li>
  <li>minimise its own negative impact on other devices and networks;</li>
  <li>limit attack surfaces, including external interfaces;</li>
  <li>reduce the impact of incidents with exploit mitigation;</li>
  <li>record and monitor relevant internal activity, with an opt-out for users;</li>
  <li>let users securely and easily delete all data and settings, and transfer data where possible.</li>
</ul>
<h2>Vulnerability handling (Annex I, Part II)</h2>
<ul>
  <li>Identify and document components and vulnerabilities, including a machine-readable SBOM covering at least top-level dependencies.</li>
  <li>Remediate vulnerabilities without delay, with security updates separate from feature updates where technically feasible.</li>
  <li>Test and review security regularly.</li>
  <li>Publish information about fixed vulnerabilities once an update is available.</li>
  <li>Have a coordinated vulnerability disclosure policy and a contact address for reports.</li>
  <li>Distribute updates securely, free of charge and with advisory messages.</li>
</ul>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p><p>Map these requirements to the Deutsche Telekom security requirements catalogue and the PSA process [placeholder] so teams do not maintain two lists.</p></div>
`
    },
    {
      id: 'conformity/risk-and-documentation', section: 'conformity', updated: '2026-12-07',
      title: 'Risk assessment and technical documentation',
      summary: 'The evidence that shows how the product meets the requirements.',
      keywords: 'risk assessment technical documentation Annex VII',
      body: `
<h2>Cybersecurity risk assessment</h2>
<p>Assess the risks across planning, design, development, production, delivery and maintenance. Consider the intended purpose, reasonably foreseeable use, operating environment and the assets to be protected. Explain how each essential requirement applies – or why it does not.</p>
<h2>Technical documentation (Annex VII)</h2>
<ul>
  <li>General description: purpose, software versions, photos or illustrations, user information.</li>
  <li>Design, development, production and vulnerability handling processes, including the SBOM and the vulnerability disclosure policy.</li>
  <li>The cybersecurity risk assessment.</li>
  <li>Information used to determine the support period.</li>
  <li>Harmonised standards, common specifications or certification schemes applied.</li>
  <li>Test reports.</li>
  <li>A copy of the EU declaration of conformity.</li>
</ul>
<p>Keep it up to date throughout the support period and for at least 10 years after placing on the market.</p>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p><p>Store the CRA technical file in the product documentation repository [placeholder]. For ODM products, the supplier provides most of the content – the product owner checks it is complete.</p></div>
`
    },
    {
      id: 'conformity/support-and-updates', section: 'conformity', updated: '2026-12-07',
      title: 'Support periods and security updates',
      summary: 'At least five years of vulnerability handling, in most cases.',
      keywords: 'support period 5 years 10 years security updates end of support',
      body: `
<ul>
  <li>The support period must reflect how long the product is expected to be used, and be <strong>at least five years</strong> – unless the product is expected to be in use for less.</li>
  <li>The end date (at least month and year) must be clearly shown at the time of purchase.</li>
  <li>Each security update must remain available for at least 10 years after it is issued, or for the rest of the support period if that is longer.</li>
  <li>Security updates must be free of charge.</li>
</ul>
<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p><p>Routers and set-top boxes often stay with customers for many years. Align the declared support period with the expected rental period and the supplier’s update commitment, and show it on the product page and in the e-shop.</p></div>
`
    },
    {
      id: 'conformity/conformity-assessment', section: 'conformity', updated: '2026-12-07',
      title: 'Choose a conformity assessment route',
      summary: 'Self-assessment or a notified body – depending on the product category.',
      keywords: 'conformity assessment module A B C H notified body harmonised standards EUCC certification',
      body: `
<div class="table-scroll"><table>
<thead><tr><th>Category</th><th>Possible routes</th></tr></thead>
<tbody>
<tr><td><span class="badge default">Default</span></td><td>Module A – internal control (self-assessment)</td></tr>
<tr><td><span class="badge class1">Class I</span></td><td>Module A <em>only if</em> harmonised standards, common specifications or EU certification (at least “substantial”) are fully applied. Otherwise module B+C or H.</td></tr>
<tr><td><span class="badge class2">Class II</span></td><td>Module B+C (EU-type examination + internal production control), module H (full quality assurance), or EU certification (at least “substantial”).</td></tr>
<tr><td><span class="badge critical">Critical</span></td><td>EU certification where required by a delegated act; otherwise as class II.</td></tr>
</tbody></table></div>
<h2>Standards and presumption of conformity</h2>
<p>Products that meet harmonised standards published in the Official Journal are presumed to meet the corresponding requirements. European standardisation organisations (CEN, CENELEC, ETSI) are developing them. Until they are available, document how you meet each requirement directly.</p>
<h2>Notified bodies</h2>
<p>Notified bodies are listed in the Commission’s NANDO database. Book them early.</p>
`
    },
    {
      id: 'conformity/declaration-and-ce', section: 'conformity', updated: '2026-12-07',
      title: 'EU declaration of conformity and CE marking',
      summary: 'The manufacturer’s formal statement that the product meets the CRA.',
      keywords: 'declaration of conformity DoC CE marking Annex V Annex VI',
      body: `
<h2>EU declaration of conformity</h2>
<p>The declaration (Annex V) states that the essential requirements are met. A simplified declaration (Annex VI) can accompany the product with a link to the full text. Where several EU acts apply, issue one declaration covering all of them.</p>
<h2>CE marking</h2>
<ul>
  <li>Affix it visibly, legibly and indelibly to the product, or to the packaging and declaration where that is not possible.</li>
  <li>For software, show it in the declaration or on the website accompanying the product.</li>
  <li>Where a notified body was involved, add its identification number.</li>
</ul>
<p>The CE marking is the manufacturer’s declaration of compliance – not a guarantee that the product has no vulnerabilities.</p>
`
    },
    {
      id: 'conformity/after-market', section: 'conformity', updated: '2026-12-07',
      title: 'After market placement',
      summary: 'Obligations continue for the whole support period.',
      keywords: 'after market placement monitoring substantial modification end of support',
      body: `
<ul>
  <li>Monitor and fix vulnerabilities and deliver security updates throughout the support period.</li>
  <li><a href="@reporting">Report</a> actively exploited vulnerabilities and severe incidents.</li>
  <li>Assess every change: a substantial modification may require a new conformity assessment.</li>
  <li>Keep the technical documentation and declaration up to date and available.</li>
  <li>Inform users when the support period is about to end.</li>
  <li>Take corrective action – up to withdrawal or recall – if the product turns out to be non-compliant.</li>
</ul>
<div class="callout"><p class="callout-title">What is a substantial modification?</p><p>A change after market placement that affects compliance with the essential requirements, or changes the intended purpose. Security updates that only reduce risk are generally not substantial modifications.</p></div>
`
    },

    // ---------------- Reporting ----------------
    {
      id: 'reporting/do-i-need-to-report', section: 'reporting', updated: '2026-12-07',
      title: 'Do I need to submit a CRA report?',
      summary: 'Manufacturers report actively exploited vulnerabilities and severe incidents affecting their products.',
      keywords: 'actively exploited vulnerability severe incident report article 14 voluntary',
      body: `
<h2>Mandatory reports (manufacturers)</h2>
<dl>
  <dt>Actively exploited vulnerability</dt>
  <dd>There is reliable evidence that a malicious actor has exploited a vulnerability in our product without the system owner’s permission.</dd>
  <dt>Severe incident</dt>
  <dd>An incident affecting the security of our product that (a) affects or could affect its ability to protect the availability, authenticity, integrity or confidentiality of sensitive or important data or functions, or (b) has led or could lead to malicious code being introduced or executed in the product or in users’ systems.</dd>
</dl>
<p>Reports go through the EU single reporting platform run by ENISA to the CSIRT designated as coordinator in the Member State of the manufacturer’s main establishment – Slovakia for Slovak Telekom, Czechia for T-Mobile CZ.</p>
<h2>Not a mandatory report</h2>
<ul>
  <li>A vulnerability without evidence of exploitation – fix it through normal vulnerability handling.</li>
  <li>Products where Telekom is only importer or distributor – inform the manufacturer instead.</li>
</ul>
<p>Anyone can also report vulnerabilities, incidents and cyber threats voluntarily.</p>
<div class="callout telekom"><p class="callout-title">Not sure?</p><p>Report to PSIRT anyway. PSIRT decides whether a CRA report is needed – that decision is not up to the person who discovers it. See <a href="@reporting/internal-process">how to report at Telekom</a>.</p></div>
`
    },
    {
      id: 'reporting/internal-process', section: 'reporting', updated: '2026-12-07',
      title: 'How to report at Telekom',
      summary: 'The internal process from discovery to the final report.',
      keywords: 'internal process PSIRT escalation report Telekom hotline',
      body: `
<div class="callout warn"><p class="callout-title">Proposed process – prototype</p><p>Roles and contacts below are placeholders until the process is approved.</p></div>
<ol class="steps">
  <li><strong>Escalate immediately</strong>Anyone who learns about a possibly exploited vulnerability or security incident in a Telekom product (from customers, suppliers, researchers, the SOC or the press) contacts PSIRT: <strong>psirt@telekom.example</strong>, hotline +421 2 0000 0000 / +420 2 0000 0000 [placeholder]. Do not wait for certainty.</li>
  <li><strong>Triage (PSIRT, within hours)</strong>Is the product in CRA scope? Is Telekom the manufacturer? Is the vulnerability actively exploited, or is the incident severe? PSIRT records the time Telekom became aware.</li>
  <li><strong>Early warning – within 24 hours</strong>The CRA Compliance Office submits the early warning via the single reporting platform, with input from PSIRT and the product owner.</li>
  <li><strong>Notification – within 72 hours</strong>Details of the product, the vulnerability or incident, and the measures taken or available to users.</li>
  <li><strong>Inform users</strong>Product owner and Communications inform affected customers and, where needed, the public about the issue and what they can do.</li>
  <li><strong>Final report</strong>Within 14 days after a fix is available (vulnerability) or one month after the notification (incident).</li>
  <li><strong>Check NIS2 in parallel</strong>If our services or network are also affected, the Security Operations team checks NIS2 reporting. See <a href="@reporting/cra-and-nis2">CRA or NIS2?</a></li>
</ol>
<div class="callout telekom"><p class="callout-title">Third-party products</p><p>If we are the importer or distributor, PSIRT informs the manufacturer without undue delay and, where there is a significant risk, the market surveillance authority.</p></div>
`
    },
    {
      id: 'reporting/deadlines', section: 'reporting', updated: '2026-12-07',
      title: 'Deadlines and required information',
      summary: '24 hours – 72 hours – 14 days or one month. Calculate your deadlines.',
      keywords: 'deadlines 24 hours 72 hours 14 days one month early warning notification final report calculator',
      body: `
<div class="deadline-chips"><div><strong>24 h</strong><span>Early warning</span></div><div><strong>72 h</strong><span>Notification</span></div><div><strong>14 days</strong><span>Final report – vulnerability, after a fix is available</span></div><div><strong>1 month</strong><span>Final report – incident, after the notification</span></div></div>
<p>The clock starts when the manufacturer <strong>becomes aware</strong> – not when the investigation is finished. Deadlines run in calendar hours, including weekends and holidays.</p>
<div data-tool="deadline-calculator"></div>
<h2>What to include</h2>
<details><summary>Actively exploited vulnerability</summary><div>
<ul>
<li><strong>Early warning (24 h):</strong> that it happened, and the Member States where the product is available, where known.</li>
<li><strong>Notification (72 h):</strong> product information, the general nature of the exploit and vulnerability, corrective or mitigating measures taken and those users can take, and how sensitive the information is.</li>
<li><strong>Final report (14 days after a fix):</strong> description including severity and impact, information about the malicious actor if available, and details of the security update or other measures.</li>
</ul></div></details>
<details><summary>Severe incident</summary><div>
<ul>
<li><strong>Early warning (24 h):</strong> whether the incident is suspected to be caused by unlawful or malicious acts, and the Member States affected, where known.</li>
<li><strong>Notification (72 h):</strong> nature of the incident, initial assessment, corrective measures taken and those users can take, and sensitivity of the information.</li>
<li><strong>Final report (1 month after the notification):</strong> detailed description including severity and impact, type of threat or root cause, and applied and ongoing mitigation.</li>
</ul></div></details>
`
    },
    {
      id: 'reporting/cra-and-nis2', section: 'reporting', updated: '2026-12-07',
      title: 'CRA or NIS2?',
      summary: 'One event can require two separate reports.',
      keywords: 'NIS2 significant incident essential entity both reports',
      body: `
<p>Telekom has obligations under both regimes. They have similar deadlines but different triggers and recipients.</p>
<div class="table-scroll"><table>
<thead><tr><th></th><th>CRA</th><th>NIS2</th></tr></thead>
<tbody>
<tr><td>Telekom’s role</td><td>Manufacturer of a product</td><td>Essential entity (electronic communications)</td></tr>
<tr><td>Trigger</td><td>Actively exploited vulnerability or severe incident affecting a <em>product</em></td><td>Significant incident affecting our <em>services</em> or network</td></tr>
<tr><td>Deadlines</td><td>24 h · 72 h · 14 days / 1 month</td><td>24 h · 72 h · 1 month</td></tr>
<tr><td>Where</td><td>EU single reporting platform → CSIRT coordinator</td><td>National CSIRT / authority (SK: NBÚ, CZ: NÚKIB)</td></tr>
</tbody></table></div>
<div class="callout telekom"><p class="callout-title">Example</p><p>Attackers exploit a vulnerability in our Telekom-branded routers and use them to disrupt our broadband service. This can be a CRA report (exploited vulnerability in our product) <em>and</em> a NIS2 report (significant incident affecting our service). PSIRT and Security Operations coordinate both.</p></div>
`
    },
    {
      id: 'reporting/reporting-faq', section: 'reporting', updated: '2026-12-07',
      title: 'Reporting questions and answers',
      summary: 'Common questions about CRA reports.',
      keywords: 'FAQ questions weekend incomplete information old products component',
      body: `
<details><summary>Do we report for products sold before 11 December 2027?</summary><div><p>Yes. Reporting obligations apply to all in-scope products on the market since 11 September 2026, whenever they were placed on the market.</p></div></details>
<details><summary>When exactly does the 24-hour clock start?</summary><div><p>When Telekom as manufacturer becomes aware of the actively exploited vulnerability or severe incident – typically when PSIRT has reliable information, not when the investigation is complete.</p></div></details>
<details><summary>What if we do not know everything after 24 hours?</summary><div><p>Submit what you know. The early warning is short by design; details follow in the notification and final report.</p></div></details>
<details><summary>The vulnerability is in a third-party component. Do we still report?</summary><div><p>Yes, if it is actively exploited in our product. Also inform the component’s maintainer.</p></div></details>
<details><summary>Do weekends and public holidays count?</summary><div><p>Yes. Deadlines run in calendar hours. PSIRT and the CRA Compliance Office have an on-call rota [placeholder].</p></div></details>
<details><summary>Do we have to inform customers?</summary><div><p>Yes. After becoming aware, the manufacturer must inform affected users – and the public where appropriate – about the issue and the measures they can take.</p></div></details>
`
    },

    // ---------------- Market surveillance ----------------
    {
      id: 'market-surveillance/authorities', section: 'market-surveillance', updated: '2026-12-07',
      title: 'Authorities in Slovakia and Czechia',
      summary: 'Who supervises the CRA and receives reports.',
      keywords: 'authorities NBU SK-CERT NUKIB ENISA market surveillance authority CSIRT',
      body: `
<div class="table-scroll"><table>
<thead><tr><th></th><th>Slovakia (Slovak Telekom)</th><th>Czechia (T-Mobile CZ)</th></tr></thead>
<tbody>
<tr><td>Market surveillance</td><td>National Security Authority (NBÚ)</td><td>To be confirmed – expected NÚKIB [placeholder]</td></tr>
<tr><td>CSIRT coordinator for CRA reports</td><td>SK-CERT (NBÚ)</td><td>To be confirmed – expected NÚKIB [placeholder]</td></tr>
<tr><td>Official guidance</td><td><a href="https://cra.nbu.gov.sk/en/" target="_blank" rel="noopener">cra.nbu.gov.sk</a></td><td><a href="https://nukib.gov.cz/" target="_blank" rel="noopener">nukib.gov.cz</a></td></tr>
</tbody></table></div>
<p>At EU level, ENISA runs the single reporting platform and the Commission coordinates market surveillance.</p>
<div class="callout telekom"><p class="callout-title">Contact with authorities</p><p>Only Legal &amp; Regulatory Affairs and the CRA Compliance Office communicate with authorities on CRA matters. Forward any request you receive to them immediately.</p></div>
`
    },
    {
      id: 'market-surveillance/inspections', section: 'market-surveillance', updated: '2026-12-07',
      title: 'Requests and inspections',
      summary: 'What authorities can ask for and how Telekom responds.',
      keywords: 'inspection request documentation evaluation sweep',
      body: `
<p>Market surveillance authorities can:</p>
<ul>
  <li>request the EU declaration of conformity, technical documentation and other information;</li>
  <li>evaluate a product, including testing samples;</li>
  <li>carry out coordinated checks (“sweeps”) across the EU;</li>
  <li>require corrective action, restrict, withdraw or recall products.</li>
</ul>
<h2>When a request arrives</h2>
<ol class="steps">
  <li><strong>Forward it</strong>Send it immediately to Legal &amp; Regulatory Affairs and the CRA Compliance Office. Do not reply yourself.</li>
  <li><strong>Collect documents</strong>The product owner provides the technical file and declaration within the internal deadline.</li>
  <li><strong>Respond</strong>Legal &amp; Regulatory Affairs responds within the deadline set by the authority.</li>
</ol>
`
    },
    {
      id: 'market-surveillance/measures-and-penalties', section: 'market-surveillance', updated: '2026-12-07',
      title: 'Corrective measures and penalties',
      summary: 'From corrective action to fines of up to €15 million or 2.5% of turnover.',
      keywords: 'penalties fines corrective measures withdrawal recall',
      body: `
<h2>Corrective measures</h2>
<p>If a product does not comply, the authority asks the economic operator to bring it into compliance, withdraw it or recall it within a set period. If that does not happen, the authority can restrict or prohibit the product.</p>
<h2>Maximum fines</h2>
<div class="table-scroll"><table>
<thead><tr><th>Breach</th><th>Up to</th></tr></thead>
<tbody>
<tr><td>Essential requirements, manufacturer obligations (Art. 13 and 14)</td><td>€15 million or 2.5% of worldwide annual turnover, whichever is higher</td></tr>
<tr><td>Other obligations</td><td>€10 million or 2%</td></tr>
<tr><td>Incorrect, incomplete or misleading information to authorities</td><td>€5 million or 1%</td></tr>
</tbody></table></div>
<p>Each Member State sets the actual penalties in national law within these limits.</p>
`
    },
    {
      id: 'market-surveillance/non-compliant-products', section: 'market-surveillance', updated: '2026-12-07',
      title: 'Spotted a non-compliant product?',
      summary: 'What to do if a product we sell or use may not meet the CRA.',
      keywords: 'non-compliant product missing CE stop sale',
      body: `
<p>Signs of non-compliance include: missing CE marking (from 11 December 2027), no EU declaration of conformity, no support period, no contact point for vulnerabilities, or known unfixed exploitable vulnerabilities.</p>
<ol class="steps">
  <li><strong>Tell the CRA Compliance Office</strong>Include the product name, supplier, where it is sold and what you noticed.</li>
  <li><strong>Stop if instructed</strong>Category management may stop sales while the issue is checked.</li>
  <li><strong>Inform the manufacturer</strong>The CRA Compliance Office contacts the manufacturer or supplier.</li>
  <li><strong>Inform the authority</strong>Where there is a significant cybersecurity risk, Legal &amp; Regulatory Affairs informs the market surveillance authority.</li>
</ol>
`
    },

    // ---------------- Guidance ----------------
    {
      id: 'guidance/news', section: 'guidance', updated: '2026-12-07',
      title: 'News and updates',
      summary: 'Internal news on CRA implementation.',
      keywords: 'news updates',
      body: '<div data-news></div>'
    },
    {
      id: 'guidance/resources', section: 'guidance', updated: '2026-12-07',
      title: 'Official resources',
      summary: 'Legal text, official guidance and national authorities.',
      keywords: 'EUR-Lex ENISA Commission NBU NUKIB standards resources links',
      body: `
<h2>Legal text</h2>
<ul>
  <li><a href="https://eur-lex.europa.eu/eli/reg/2024/2847/oj" target="_blank" rel="noopener">Regulation (EU) 2024/2847 – Cyber Resilience Act (EUR-Lex)</a></li>
</ul>
<h2>European Commission and ENISA</h2>
<ul>
  <li><a href="https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act" target="_blank" rel="noopener">European Commission – Cyber Resilience Act</a></li>
  <li><a href="https://www.enisa.europa.eu/" target="_blank" rel="noopener">ENISA – EU Agency for Cybersecurity</a></li>
  <li><a href="https://webgate.ec.europa.eu/single-market-compliance-space/notified-bodies" target="_blank" rel="noopener">NANDO – notified bodies database</a></li>
</ul>
<h2>National authorities</h2>
<ul>
  <li><a href="https://cra.nbu.gov.sk/en/" target="_blank" rel="noopener">NBÚ – CRA guidance (Slovakia)</a></li>
  <li><a href="https://www.sk-cert.sk/" target="_blank" rel="noopener">SK-CERT</a></li>
  <li><a href="https://nukib.gov.cz/" target="_blank" rel="noopener">NÚKIB (Czechia)</a></li>
</ul>
<h2>Internal</h2>
<ul>
  <li>Deutsche Telekom security requirements catalogue [placeholder]</li>
  <li>CRA supplier contract clauses – Procurement [placeholder]</li>
  <li>CRA e-learning [placeholder]</li>
</ul>
`
    },
    {
      id: 'guidance/glossary', section: 'guidance', updated: '2026-12-07',
      title: 'Glossary',
      summary: 'Short definitions of CRA terms.',
      keywords: 'glossary definitions terms',
      body: `
<dl>
  <dt>Product with digital elements</dt><dd>Software or hardware and its remote data processing solutions, including components placed on the market separately.</dd>
  <dt>Remote data processing</dt><dd>Data processing at a distance, designed by or for the manufacturer, without which the product cannot perform one of its functions.</dd>
  <dt>Making available on the market</dt><dd>Any supply of a product for distribution or use in the EU in the course of a commercial activity, paid or free.</dd>
  <dt>Placing on the market</dt><dd>The first making available of a product on the EU market.</dd>
  <dt>Economic operator</dt><dd>Manufacturer, authorised representative, importer, distributor or other person subject to CRA obligations.</dd>
  <dt>Substantial modification</dt><dd>A change after market placement that affects compliance with the essential requirements or changes the intended purpose.</dd>
  <dt>Actively exploited vulnerability</dt><dd>A vulnerability for which there is reliable evidence that a malicious actor has exploited it without the owner’s permission.</dd>
  <dt>Severe incident</dt><dd>An incident that affects the product’s ability to protect data or functions, or leads to malicious code being executed.</dd>
  <dt>Support period</dt><dd>The period during which the manufacturer must handle vulnerabilities effectively – normally at least five years.</dd>
  <dt>SBOM</dt><dd>Software bill of materials – a formal record of the components in a product and their supply chain relationships.</dd>
  <dt>Notified body</dt><dd>An independent conformity assessment body notified by a Member State.</dd>
  <dt>Harmonised standard</dt><dd>A European standard whose reference is published in the Official Journal; following it gives a presumption of conformity.</dd>
  <dt>CSIRT coordinator</dt><dd>The national computer security incident response team that receives CRA reports via the single reporting platform.</dd>
  <dt>Single reporting platform</dt><dd>The EU platform run by ENISA for submitting CRA reports.</dd>
  <dt>PSIRT</dt><dd>Product Security Incident Response Team – Telekom’s team handling vulnerabilities and incidents in our products.</dd>
</dl>
`
    },

    // ---------------- Tools ----------------
    {
      id: 'tools/scope-check', section: 'tools', updated: '2026-12-07',
      title: 'Scope and category check',
      summary: 'Find out in a few questions whether the CRA applies to a product and which category it is in.',
      keywords: 'tool wizard questionnaire scope category',
      body: '<div data-tool="scope-check"></div><p>Background: <a href="@getting-started/scope">Does the CRA apply?</a> · <a href="@getting-started/categories">Product categories</a></p>'
    },
    {
      id: 'tools/role-finder', section: 'tools', updated: '2026-12-07',
      title: 'Role finder',
      summary: 'Find out whether Telekom is the manufacturer, importer or distributor of a product.',
      keywords: 'tool wizard role manufacturer importer distributor',
      body: '<div data-tool="role-finder"></div><p>Background: <a href="@getting-started/roles">What is Telekom’s role?</a> · <a href="@obligations/telekom-portfolio">Telekom products and roles</a></p>'
    },
    {
      id: 'tools/deadline-calculator', section: 'tools', updated: '2026-12-07',
      title: 'Reporting deadline calculator',
      summary: 'Enter when Telekom became aware and get the CRA reporting deadlines.',
      keywords: 'tool calculator deadlines 24 72',
      body: '<div data-tool="deadline-calculator"></div><p>Background: <a href="@reporting/deadlines">Deadlines and required information</a> · <a href="@reporting/internal-process">How to report at Telekom</a></p>'
    },

    // ---------------- Standalone ----------------
    {
      id: 'contact', updated: '2026-12-07',
      title: 'Contacts',
      summary: 'Who to contact about the CRA at Slovak Telekom and T-Mobile CZ.',
      keywords: 'contact email phone PSIRT compliance legal procurement',
      body: `
<div class="callout warn"><p class="callout-title">Placeholders</p><p>All contacts on this page are examples for the prototype.</p></div>
<div class="table-scroll"><table>
<thead><tr><th>Team</th><th>Ask about</th><th>Contact</th></tr></thead>
<tbody>
<tr><td><strong>Product Security (PSIRT)</strong></td><td>Exploited vulnerabilities, incidents – 24/7</td><td>psirt@telekom.example<br>SK +421 2 0000 0000<br>CZ +420 2 0000 0000</td></tr>
<tr><td><strong>CRA Compliance Office</strong></td><td>Scope, roles, categories, conformity, documentation</td><td>cra@telekom.example</td></tr>
<tr><td><strong>Legal &amp; Regulatory Affairs</strong></td><td>Authority requests, contracts, interpretation</td><td>legal-cra@telekom.example</td></tr>
<tr><td><strong>Procurement – Supplier Security</strong></td><td>CRA clauses in supplier contracts</td><td>supplier-security@telekom.example</td></tr>
<tr><td><strong>Security Operations</strong></td><td>NIS2 incidents affecting services and network</td><td>soc@telekom.example</td></tr>
</tbody></table></div>
<p>Feedback on this hub: <a href="mailto:cra@telekom.example?subject=CRA%20Hub%20feedback">cra@telekom.example</a></p>
`
    },
    {
      id: 'about', updated: '2026-12-07',
      title: 'About this hub',
      summary: 'What the CRA Hub is and how to use it.',
      keywords: 'about prototype disclaimer',
      body: `
<p>The CRA Hub is an internal guidance portal for employees of Slovak Telekom and T-Mobile Czech Republic who work on products affected by the EU Cyber Resilience Act – product owners, engineers, security, procurement, sales and legal teams.</p>
<p>It explains the Regulation in plain language and adds how Telekom applies it: our typical roles, products and internal processes.</p>
<h2>Status</h2>
<p>This is a <strong>prototype</strong>. Contacts and processes marked [placeholder] are examples, and content has not yet been legally reviewed.</p>
<h2>Non-binding</h2>
<p>The text of Regulation (EU) 2024/2847, Commission acts and decisions of the competent authorities take precedence over this hub.</p>
<h2>Credits</h2>
<p>The structure follows the task-based approach of the public CRA guidance by the Slovak National Security Authority (<a href="https://cra.nbu.gov.sk/en/" target="_blank" rel="noopener">cra.nbu.gov.sk</a>). This hub is not affiliated with or endorsed by NBÚ.</p>
`
    }
  ],

  tools: {
    common: {
      step: 'Question {n} of up to {total}',
      back: 'Back',
      restart: 'Start again',
      result: 'Result',
      next: 'Next steps',
      yourAnswers: 'Your answers',
      disclaimer: 'First orientation only. Confirm the result with the CRA Compliance Office and keep a record in the product file.',
      badges: { default: 'Default category', class1: 'Important – class I', class2: 'Important – class II', critical: 'Critical', out: 'Out of scope', check: 'Needs review', manufacturer: 'Manufacturer', importer: 'Importer', distributor: 'Distributor', user: 'User' }
    },

    scope: {
      start: 'pde',
      nodes: {
        pde: {
          q: 'Is it a product with digital elements?',
          help: 'Software or hardware, including its remote data processing solutions, or a software/hardware component sold separately. Examples: router, mobile app, set-top box firmware, IoT sensor.',
          options: [
            { label: 'Yes – it is software, hardware, or both', next: 'connect' },
            { label: 'No – it is a service only, or has no digital elements', next: 'out_pde' },
            { label: 'Not sure', next: 'unsure' }
          ]
        },
        connect: {
          q: 'Does its intended or foreseeable use include a data connection to a device or network?',
          help: 'Direct or indirect, logical or physical: Wi-Fi, Ethernet, Bluetooth, USB, mobile network, or via another device. A USB port used for updates counts.',
          options: [
            { label: 'Yes', next: 'market' },
            { label: 'No – it never connects to anything', next: 'out_connect' }
          ]
        },
        market: {
          q: 'How will the product be supplied?',
          options: [
            { label: 'Sold, rented or given to customers or other companies in the EU', hint: 'Paid or free – including other Deutsche Telekom group companies.', next: 'excluded' },
            { label: 'Used only inside our own company', hint: 'Never supplied to anyone else.', next: 'internal' },
            { label: 'Published as non-commercial open source', hint: 'Not monetised in any way.', next: 'oss' }
          ]
        },
        excluded: {
          q: 'Is it covered by one of these specific regimes?',
          options: [
            { label: 'Medical or in-vitro diagnostic device', next: 'out_sector' },
            { label: 'Motor vehicle or vehicle component under type-approval', next: 'out_sector' },
            { label: 'Civil aviation or marine equipment', next: 'out_sector' },
            { label: 'Exclusively for national security, defence or classified information', next: 'out_sector' },
            { label: 'None of these', next: 'category' }
          ]
        },
        category: {
          q: 'Which description best fits the product’s core functionality?',
          help: 'Choose the first that applies.',
          options: [
            { label: 'Smartcard, secure element, hardware security box or smart meter gateway', next: 'critical' },
            { label: 'Firewall, intrusion detection/prevention, hypervisor or container runtime', hint: 'Also tamper-resistant microprocessors or microcontrollers.', next: 'class2' },
            { label: 'Router, modem for internet connection, or network switch', next: 'class1' },
            { label: 'VPN, network management, SIEM, PKI software, or network interface', next: 'class1' },
            { label: 'Operating system, browser, password manager, anti-malware, identity/access management or boot manager', next: 'class1' },
            { label: 'Smart home security device, smart home assistant, connected toy, or health/children’s wearable', hint: 'E.g. door lock, security camera, baby monitor, alarm system.', next: 'class1' },
            { label: 'Microprocessor, microcontroller, ASIC or FPGA with security functions', next: 'class1' },
            { label: 'None of the above', hint: 'E.g. set-top box, mobile app, smart TV, printer, game.', next: 'default' }
          ]
        },
        default: {
          result: true, tone: 'in', badge: 'default', title: 'In scope – default category',
          text: '<p>Self-assessment (module A, internal control) is possible. You must still meet all essential requirements, draw up technical documentation, issue the EU declaration of conformity and affix the CE marking before placing units on the market from 11 December 2027.</p><p><strong>Reporting obligations already apply.</strong></p>',
          links: [{ label: 'Essential cybersecurity requirements', href: 'conformity/security-requirements' }, { label: 'Conformity assessment routes', href: 'conformity/conformity-assessment' }, { label: 'Find Telekom’s role', href: 'tools/role-finder' }]
        },
        class1: {
          result: true, tone: 'in', badge: 'class1', title: 'In scope – important product, class I',
          text: '<p>Self-assessment (module A) is allowed <strong>only if</strong> you fully apply harmonised standards, common specifications or a European cybersecurity certification scheme (at least “substantial”). Otherwise a notified body must be involved (module B+C or H).</p><p>Telekom-branded routers and modems are in this category. <strong>Reporting obligations already apply.</strong></p>',
          links: [{ label: 'Conformity assessment routes', href: 'conformity/conformity-assessment' }, { label: 'Product categories', href: 'getting-started/categories' }, { label: 'Find Telekom’s role', href: 'tools/role-finder' }]
        },
        class2: {
          result: true, tone: 'in', badge: 'class2', title: 'In scope – important product, class II',
          text: '<p>Third-party conformity assessment is mandatory: EU-type examination (module B+C), full quality assurance (module H), or a European cybersecurity certification scheme at assurance level “substantial” or higher.</p><p><strong>Reporting obligations already apply.</strong></p>',
          links: [{ label: 'Conformity assessment routes', href: 'conformity/conformity-assessment' }, { label: 'Find Telekom’s role', href: 'tools/role-finder' }]
        },
        critical: {
          result: true, tone: 'in', badge: 'critical', title: 'In scope – critical product',
          text: '<p>A European cybersecurity certificate may be required by a Commission delegated act. Until then, the class II routes apply (module B+C or H).</p><p>For SIM cards and eSIM, a legal assessment is pending – contact the CRA Compliance Office.</p>',
          links: [{ label: 'Conformity assessment routes', href: 'conformity/conformity-assessment' }, { label: 'Contacts', href: 'contact' }]
        },
        out_pde: {
          result: true, tone: 'out', badge: 'out', title: 'Probably outside the CRA',
          text: '<p>The CRA covers products with digital elements. A pure service – such as a telecom or cloud service without supplied software or hardware – is generally not in scope. NIS2 obligations may still apply to the service.</p><p>Exception: if the service is the remote data processing solution of a product (the product cannot work without it), it is in scope together with that product.</p>',
          links: [{ label: 'CRA or NIS2?', href: 'reporting/cra-and-nis2' }]
        },
        out_connect: {
          result: true, tone: 'out', badge: 'out', title: 'Probably outside the CRA',
          text: '<p>Products without any data connection are outside the CRA. Double-check service ports, debug interfaces and update mechanisms – they count as connections.</p>',
          links: [{ label: 'Does the CRA apply?', href: 'getting-started/scope' }]
        },
        internal: {
          result: true, tone: 'out', badge: 'out', title: 'Not made available on the market',
          text: '<p>Software or devices used only inside our company are not made available on the market, so CRA obligations generally do not apply. Telekom is a <em>user</em>: buy CRA-compliant products and apply NIS2 risk management.</p><p>If you later supply it to customers or another group company, run this check again.</p>',
          links: [{ label: 'What is Telekom’s role?', href: 'getting-started/roles' }]
        },
        oss: {
          result: true, tone: 'out', badge: 'out', title: 'Non-commercial open source is outside the CRA',
          text: '<p>If the software is monetised – for example through paid features, or it is integrated into a product we sell – it can be in scope. When Telekom integrates open source into its own product, Telekom is responsible as manufacturer.</p>',
          links: [{ label: 'Open source', href: 'obligations/open-source' }]
        },
        out_sector: {
          result: true, tone: 'out', badge: 'out', title: 'Covered by sector legislation',
          text: '<p>These products follow their own EU rules, which already include cybersecurity requirements. Confirm with the CRA Compliance Office, as some products may still be partly in scope.</p>',
          links: [{ label: 'Contacts', href: 'contact' }]
        },
        unsure: {
          result: true, tone: 'check', badge: 'check', title: 'Needs a closer look',
          text: '<p>Send a short product description to the CRA Compliance Office. Until you have an answer, treat the product as potentially in scope – especially for reporting.</p>',
          links: [{ label: 'Does the CRA apply?', href: 'getting-started/scope' }, { label: 'Contacts', href: 'contact' }]
        }
      }
    },

    role: {
      start: 'supply',
      nodes: {
        supply: {
          q: 'Will Telekom supply the product to anyone outside its own legal entity?',
          help: 'Customers, business partners or other group companies – by sale, rental or for free.',
          options: [
            { label: 'Yes', next: 'origin' },
            { label: 'No – we only use it ourselves', next: 'user' }
          ]
        },
        origin: {
          q: 'Who develops the product, and under whose name is it marketed?',
          options: [
            { label: 'Telekom develops it (in-house or through a contractor) under a Telekom name', next: 'manufacturer' },
            { label: 'A third party makes it, but it is sold under a Telekom name or trademark', hint: 'White label / ODM product.', next: 'manufacturer_brand' },
            { label: 'A third party makes it and it is sold under the third party’s brand', next: 'modify' }
          ]
        },
        modify: {
          q: 'Does Telekom change the product in a way that affects its cybersecurity or intended purpose?',
          help: 'For example custom firmware, added features, or changes to security settings beyond what the manufacturer allows.',
          options: [
            { label: 'Yes – we substantially modify it', next: 'manufacturer_mod' },
            { label: 'No – we supply it as the manufacturer intended', hint: 'Configuration within the manufacturer’s options is fine.', next: 'source' }
          ]
        },
        source: {
          q: 'Where is the manufacturer established, and from whom do we buy?',
          options: [
            { label: 'Outside the EU – and Telekom is first to place it on the EU market', next: 'importer' },
            { label: 'In the EU, or we buy from an EU importer or distributor', next: 'distributor' },
            { label: 'Not sure', next: 'unsure' }
          ]
        },
        manufacturer: {
          result: true, tone: 'in', badge: 'manufacturer', title: 'Telekom is the manufacturer',
          text: '<p>Telekom has the full set of obligations: essential requirements, risk assessment, technical documentation, conformity assessment, EU declaration of conformity, CE marking, vulnerability handling for the support period, and reporting.</p>',
          links: [{ label: 'Manufacturer obligations', href: 'obligations/manufacturers' }, { label: 'Scope and category check', href: 'tools/scope-check' }]
        },
        manufacturer_brand: {
          result: true, tone: 'in', badge: 'manufacturer', title: 'Telekom is the manufacturer (own brand)',
          text: '<p>Placing a product on the market under your own name or trademark makes you the manufacturer, even if a supplier designed and built it.</p><p>Make sure the supplier contract gives Telekom the technical documentation, SBOM, vulnerability notifications and security updates for the whole support period.</p>',
          links: [{ label: 'Manufacturer obligations', href: 'obligations/manufacturers' }, { label: 'Telekom products and roles', href: 'obligations/telekom-portfolio' }]
        },
        manufacturer_mod: {
          result: true, tone: 'in', badge: 'manufacturer', title: 'Telekom becomes the manufacturer of the modified product',
          text: '<p>A substantial modification makes Telekom the manufacturer for the affected part – or for the whole product if the change affects it as a whole. Document what was changed and repeat the conformity assessment where needed.</p>',
          links: [{ label: 'After market placement', href: 'conformity/after-market' }, { label: 'Manufacturer obligations', href: 'obligations/manufacturers' }]
        },
        importer: {
          result: true, tone: 'in', badge: 'importer', title: 'Telekom is the importer',
          text: '<p>Before placing the product on the market, check the conformity assessment, technical documentation, CE marking, declaration and instructions. Add Telekom’s name and address. Inform the manufacturer about vulnerabilities and keep the declaration for 10 years.</p>',
          links: [{ label: 'Importer obligations', href: 'obligations/importers' }]
        },
        distributor: {
          result: true, tone: 'in', badge: 'distributor', title: 'Telekom is a distributor',
          text: '<p>Check the CE marking, declaration and information before selling. Do not sell products you believe are non-compliant, inform the manufacturer about vulnerabilities, and inform the authority if there is a significant risk.</p>',
          links: [{ label: 'Distributor obligations', href: 'obligations/distributors' }, { label: 'Non-compliant products', href: 'market-surveillance/non-compliant-products' }]
        },
        user: {
          result: true, tone: 'out', badge: 'user', title: 'Telekom is a user, not an economic operator',
          text: '<p>CRA obligations do not fall on Telekom for this product. Use the CRA in procurement: from 11 December 2027 require CE marking, a declared support period, an SBOM and a vulnerability contact. NIS2 supply-chain duties apply.</p>',
          links: [{ label: 'CRA or NIS2?', href: 'reporting/cra-and-nis2' }]
        },
        unsure: {
          result: true, tone: 'check', badge: 'check', title: 'Needs a closer look',
          text: '<p>Ask Procurement for the supply chain details (manufacturer, country, supplier) and contact the CRA Compliance Office.</p>',
          links: [{ label: 'Contacts', href: 'contact' }]
        }
      }
    },

    deadline: {
      title: 'Calculate your deadlines',
      intro: 'Enter when Telekom became aware. The deadlines are calculated in your local time.',
      typeLabel: 'What happened?',
      typeVuln: 'Actively exploited vulnerability',
      typeIncident: 'Severe incident',
      awareLabel: 'Telekom became aware on',
      awareHint: 'The moment the manufacturer has reliable information.',
      fixLabel: 'Fix or mitigation available on (optional)',
      fixHint: 'Needed for the final report deadline.',
      notifLabel: 'Notification submitted on (optional)',
      notifHint: 'If empty, the 72-hour deadline is used.',
      needAware: 'Enter the date and time Telekom became aware.',
      resultVuln: 'Deadlines – actively exploited vulnerability',
      resultIncident: 'Deadlines – severe incident',
      rowInternal: 'Escalate to PSIRT',
      rowInternalNote: 'Internal step – do not wait.',
      immediately: 'Immediately',
      rowEarly: 'Early warning',
      rowEarlyNoteVuln: '24 hours: that it happened and the affected Member States.',
      rowEarlyNoteInc: '24 hours: suspected malicious cause and affected Member States.',
      rowNotif: 'Notification',
      rowNotifNoteVuln: '72 hours: product, nature of exploit, measures taken and for users.',
      rowNotifNoteInc: '72 hours: nature of the incident, initial assessment, measures.',
      rowFinal: 'Final report',
      rowFinalNoteVuln: '14 days after a fix or mitigation is available.',
      rowFinalPendingVuln: 'Once a fix is available + 14 days',
      rowFinalNoteInc: 'One month after the notification.',
      rowUsers: 'Inform affected users',
      rowUsersNote: 'About the issue and the measures they can take.',
      rowUsersWhen: 'As soon as possible after becoming aware',
      overdue: 'Overdue',
      copy: 'Copy deadlines',
      copied: 'Copied to clipboard.',
      disclaimer: 'Calculated in calendar hours, including weekends and public holidays. PSIRT confirms the official time of awareness.'
    }
  }
};
