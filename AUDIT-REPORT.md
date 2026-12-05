# THE AECNOVA — Complete Website Audit & Redesign Report

**Review date:** 7 November 2026  
**Source:** `aecnova-website2.zip` and the accompanying website implementation brief  
**Scope:** Static HTML/CSS/JavaScript site, content configuration, images, SEO, accessibility, contact form and Netlify deployment setup.

## 1. Executive summary

The supplied website had a useful multi-page static foundation and seven project-image assets, but several credibility, lead-generation and maintenance issues reduced its readiness for international AEC clients. The redesign keeps the existing static architecture and project evidence while improving the company positioning, service structure, standards coverage, project presentation, contact workflow and SEO foundations.

The revised positioning is **THE AECNOVA — MEPF CAD, BIM & Construction Documentation Solutions**, supported by **Experienced MEPF & BIM Professionals**. It does not state an individual experience duration or team headcount and avoids invented company history, client metrics and certifications.

## 2. Original-source audit findings

| Area | Finding | Action taken |
|---|---|---|
| Company positioning | Founder profile and team-size wording were rendered on the About page. | Replaced with experienced MEPF & BIM professionals / collaborative engineering production team wording. |
| Service claims | Original service menu advertised AI drawing analysis, Scan to BIM and parametric families, which were outside the supplied approved service brief. | Removed these claims from the public service menu, contact form and FAQ. |
| Service structure | A long flat list mixed modeling, drafting, coordination and delivery outputs. | Reorganized into five clear categories. |
| Software assets | Homepage referenced a missing `newforma.png`; CADmep and RIB CostX were not represented. | Removed the broken Newforma reference; added CADmep and CostX as text-only listings because verified image logos were not supplied. |
| Contact form | JavaScript prevented submission, hid the form and showed a success message without sending the inquiry. | Configured Netlify Forms with named fields, honeypot, multipart file input and thank-you page. |
| Projects | Project images were CSS backgrounds, making meaningful alternative text and keyboard interaction harder. | Changed to real image elements with descriptive alt text and keyboard-operable project buttons. Added category labels and filters. |
| SEO | The sitemap and robots file referenced the stale `rs-bim-services.netlify.app` host. | Replaced the stale host with a clearly marked production-domain placeholder; final domain remains to be confirmed. |
| Performance | Stylesheet imported Google Fonts from an external service. | Removed the external font import and retained system font fallbacks. |
| Netlify setup | Static hosting config was minimal and did not define common response headers. | Preserved static publish behavior and added security / cache headers. |

### Additional source checks
- The source archive contained 41 ZIP entries and 37 files in the site root tree.
- One broken local asset reference was found before modification: `newforma.png`.
- All seven existing project image files were present and retained.
- Project JPG files were each under 200 KB.
- No obvious API-key, password or token patterns were found in the scanned source files.
- No project dates were present in the project configuration; none were invented.

## 3. Competitor benchmarking

The benchmark is based on publicly available pages of the five companies named in the brief. This is a directional UX/content benchmark, not a claim about their internal operations or verified client outcomes.

| Company | Public-facing strengths observed | THE AECNOVA opportunity |
|---|---|---|
| ENG BIM | Field-focused “build-ready BIM” positioning; MEPF modeling, coordination and digital fabrication; navigation by customer type and portfolio sector; clear estimate/contact pathways. | Lead with construction-oriented outputs, show service-specific deliverables, and help contractors / consultants quickly identify relevant support. |
| Excelize | Distinct messaging for general contractors, architecture firms, MEPF engineering firms and subcontractors; clear service families for coordination, quantity takeoffs, shop, fabrication and spool drawings; consultation and case-study pathways. | Add audience-specific landing sections and stronger project case studies. Explain how THE AECNOVA fits into the client's production workflow. |
| BIMACME | MEPF-focused service taxonomy, LOD references, code/standard language, coordination and QA/QC messaging, project/case-study links and meeting CTA. | Make discipline coverage, LOD capability, QA/QC process and regional standards easier to scan. |
| The Engineering Design | Broad lifecycle organization from modeling to coordination, documentation, as-builts, constructability, BIM management and process guidance. | Keep THE AECNOVA focused on MEPF CAD/BIM and construction support, but make the journey from modeling to documentation more explicit. |
| Edifice Expert | Clear separation between BIM services and MEPF services; visible CAD drafting, CAD-to-BIM, clash detection, as-builts and shop drawings; prominent quote/contact route. | Keep CAD and BIM equally visible and avoid implying licensed design approval where not verified. |

### Benchmark-derived design principles
1. **Audience clarity:** use language for MEPF contractors, general contractors, engineering consultants and BIM/VDC managers.
2. **Deliverable clarity:** show what a client receives—models, coordination files, shop drawings, fabrication drawings, as-builts, markups and quantity support.
3. **Evidence before claims:** show genuine project imagery and technical scope; do not imitate competitor statistics, client counts or certifications.
4. **Conversion path:** request a quote, submit drawings and contact the team should be easy to find from every main page.
5. **Focused positioning:** THE AECNOVA should not claim the broad architecture, structural, software-development or scan-to-BIM scope of larger providers unless those services are genuinely offered.

## 4. Revised information architecture

- Home
- Services
- About
- Projects
- Process
- Why Us
- Contact
- Privacy Policy / Terms & Conditions
- Thank-you page for successful form submission

## 5. Service structure implemented

### A. MEPF BIM Modeling
HVAC, plumbing, fire protection / firefighting, electrical, process piping, equipment and plant rooms, pipe racks and rooftop plant coordination.

### B. MEPF CAD Services
MEPF CAD drafting, HVAC, plumbing, firefighting and electrical drafting, 2D CAD-to-3D BIM conversion and construction drawing production.

### C. BIM Coordination & VDC
Multidisciplinary coordination, clash detection and resolution, Navisworks coordination, constructability reviews, architectural / structural coordination and model QA/QC.

### D. Construction Documentation
MEPF shop drawings, fabrication drawings, coordination drawings, as-built drawings, redline updates, construction documentation and quantity take-off support.

### E. Engineering Support
Plumbing system understanding, water supply and drainage, HVAC and fire-protection coordination, equipment placement, technical drawing reviews and MEPF estimation support.

## 6. Project portfolio treatment

All seven supplied project names, descriptions, locations, role/software details, LOD values, tags and image files were preserved. Category labels were derived from the existing discipline information:
- Healthcare & Pharmaceutical: Liquidia Process Facility; Novo QC Facility
- Data Centers: Data Centre MEPF
- Airport & Infrastructure: Al Wajh Airport
- Commercial: BCSO Sheriff Office
- Residential: HRH Villa Electrical; Carlyle & Four Seasons

No Industrial or Religious Facilities category was populated because no corresponding project evidence was supplied. Existing project dates were not present in the source data.

## 7. Software and logo treatment

The homepage retains the supplied software image assets for Revit, AutoCAD, Navisworks Manage, Autodesk Construction Cloud, Autodesk Forma, Dynamo, Bluebeam Revu and Microsoft Excel. Autodesk Fabrication CADmep and RIB CostX are included as text-only software entries because no verified original logo files were present in the ZIP. This avoids fabricating brand marks.

## 8. Codes and standards

A dedicated page now lists the requested references for:
- USA: ASHRAE, IPC, UPC, IMC, IBC, NFPA, NEC and SMACNA.
- GCC: UAE Fire and Life Safety Code, Saudi Building Code, Qatar Construction Specifications, applicable local authority requirements, NFPA and ASHRAE.
- UK: British Standards, BS EN, CIBSE, UK Building Regulations and BS 7671.
- Canada: National Building Code of Canada, Canadian Electrical Code and applicable CSA standards.
- Australia: National Construction Code and relevant AS/NZS standards.
- BIM: ISO 19650 and BIMForum LOD Specification.

The site explicitly says that references are subject to project scope, applicable editions, local authority requirements and professional review. They do not imply certification, guaranteed compliance, engineering design approval or professional sign-off.

## 9. Lead generation and form implementation

The contact form now includes:
- Name
- Company
- Email
- Country
- Project type
- Required services
- Project description
- Optional file attachments

The previous fake-success JavaScript handler has been removed. The form uses Netlify Forms markup, a hidden form-name field, a honeypot and a thank-you destination. **The form still requires a real Netlify deployment, form detection and a live submission test.** A static local preview cannot confirm actual email delivery or Netlify dashboard capture.

## 10. SEO, performance and accessibility changes

- Updated page titles and meta descriptions.
- Added Open Graph metadata to key pages.
- Added Organization structured data to the homepage.
- Replaced background-only project imagery with semantic image elements and alt text.
- Added keyboard-operable project lightbox controls and Escape-to-close behavior.
- Added project category filters with pressed state semantics.
- Added reduced-motion CSS support.
- Removed the external Google Fonts import.
- Added Netlify response headers for content-type protection, referrer policy, frame restrictions, permissions policy and cache behavior.

## 11. Verification status

**Static checks passed:**
- `node --check` passes for `config.js`, `main.js` and `icons.js`.
- Static scan found no missing local links, images or script references after the changes.
- All seven configured project image paths exist.
- Service icon references exist in the local icon library.
- The source scan found no obvious API key / password / token patterns.

**Not yet verified:**
- Cross-device visual rendering in a real browser: the available local browser environment blocked both localhost and file navigation during this run.
- Netlify form delivery and attachment receipt: requires deployment and a real submission.
- Final production sitemap: requires the actual production domain.
- Legal compliance of privacy and terms pages: requires review against actual data practices and applicable jurisdictions.

## 12. Launch checklist

1. Production domain is set to https://theaecnova.com in sitemap.xml, robots.txt and canonical tags.
2. Add the final sitemap URL to `robots.txt`.
3. Deploy the site to Netlify and enable form detection.
4. Submit a real test inquiry and confirm the submission in Netlify Forms.
5. Configure Netlify form notification recipients.
6. Test the optional file attachment and confirm file size/type constraints.
7. Verify the email, telephone and WhatsApp contact details.
8. Obtain approval to publish all project names, images and descriptions.
9. Have privacy and terms reviewed by a qualified legal professional.
10. Test desktop, tablet and mobile layouts on the live domain.

## 13. Reference websites

- ENG BIM — https://engbim.com/
- Excelize — https://excelize.com/
- BIMACME — https://www.bimacme.com/
- The Engineering Design — https://www.theengineeringdesign.com/
- Edifice Expert — https://www.edificeexpert.com/

**Prepared as a source-code improvement and benchmark report.** This report does not certify the company, its engineering services or the compliance of any project deliverable.
