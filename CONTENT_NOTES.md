# MR Softwares redesign – content notes & flagged inconsistencies

All copy was extracted from https://mrsoftwares.in/ (home, about-us, contact, our-portfolio, case-studies,
careers, jobs, toll-sudhar, treehouse-education-accessories, fluidonomics, staff-attendance-and-hr-management,
privacy-policy, terms-conditions). Only spelling / grammar / formatting was cleaned up.
Product logos, client logos and project images are the originals from the existing site (optimised to WebP).

## Inconsistencies found on the existing website (NOT resolved – please confirm)

1. **Start date** – Home page: "started its operations on Sept **2008**". About page: "started software operations in
   Sept, **2015**" while its Milestones list says "Founded in **2008**". Case-studies page says "since 2015";
   the Toll Sudhar page says "सितंबर 2015". The redesign keeps each page's original wording (home = 2008,
   about paragraph = 2015, milestones = 2008). No "years of experience" figure is shown because it can't be derived reliably.
2. **Number of websites** – Home: "over **200+** websites actively managed by us *or hosted on our server with one-time
   development*". About milestones: "over **100+** actively managed websites". These can both be true (different
   definitions) so both are shown with their original definitions.
3. **Support hours** – About: "9 AM – 7 PM IST (+5:30 GMT) support". Terms & Conditions: "Mon – Sat 10 AM to 7 PM".
4. **Phone numbers** – Contact page lists +91 7000152335, +91 8269244088, +91 0734 3591218. The footer shows
   1800-212-8088 and "+91-7000152335" but the footer link dials **+91 9981156525** (same number is used for WhatsApp).
5. **PIN code** – Contact page: "Ujjain (MP) – **4560102**" (7 digits, looks like a typo). Footer / jobs / map: **456010**. 456010 is used.
6. **Original "Services" menu** linked to *Our Portfolio* and *Case Studies*, not to services. The redesign
   adds proper Services pages; Portfolio is a top-level item and Case Studies lives in the footer and Portfolio page.
7. **Services list** – The live site lists six "features" (Cloud Development, Managed IT Solutions, Custom Development,
   App and iOS development, ECommerce/Web Development, Domain Management). The brief lists nine; ERP & CRM, IoT,
   and Web Development are described in the About / case-study copy ("custom web based CRM/ERP interfaces",
   "IoT devices are the new wave…"). Web Development and E-commerce are separated using the original sentences.
8. **Nitiraj Engineers** – the live inner page ("nitiraj-engineers") could not be retrieved separately (it returned the
   homepage). The redesigned page uses the showcase text plus the CEO testimonial. The testimonial credit reads
   "Nititraj Engineers" on the live site; "Nitiraj" is used here.
9. **Takshshela / Takshshila** – spelled "Takshshela" in the testimonial; the logo reads TAKSHSHELA. Original spelling kept.
10. **WaaHapp** – "Read more" on the home page links to `#`; `https://waahapp.in/` appears elsewhere in the page source and is used.
11. **Privacy policy** mentions "your school" and the school app (eSchool). Text kept verbatim; it may need to be generalised.
12. **"99.97% availability"** appears as a claim in the Cloud Development blurb – shown as-is.
13. The home meta keywords on the live site contain template leftovers ("Responsive Pricing Table, $29, $59, $129") – not reused.

## Not invented
No new statistics, clients, testimonials or services were added. Product "screenshots" don't exist on the live site, so
product visuals are illustrative HTML/CSS interface mock-ups with no real data (labelled "Illustrative interface preview").

## URLs
Original slugs are preserved as client-side routes: `/#/about-us`, `/#/contact`, `/#/our-portfolio`, `/#/case-studies`,
`/#/careers`, `/#/jobs`, `/#/toll-sudhar`, `/#/privacy-policy`, `/#/terms-conditions`,
`/#/treehouse-education-accessories`, `/#/nitiraj-engineers`, `/#/fluidonomics`, `/#/staff-attendance-and-hr-management`.
When deployed on a real server, a request such as `/about-us/` is redirected on load to `/#/about-us`.
For true server-side 301s add a rewrite rule on the host (e.g. `/about-us/ → /#/about-us`).
