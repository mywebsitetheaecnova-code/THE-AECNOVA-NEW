# THE AECNOVA website — revised source package

## What changed
- Repositioned the company around experienced MEPF & BIM professionals; removed personal experience duration and team-size statements.
- Reorganized the requested scope into five service categories: MEPF BIM Modeling, MEPF CAD Services, BIM Coordination & VDC, Construction Documentation, and Engineering Support.
- Removed unsupported AI drawing-analysis, Scan-to-BIM and parametric-family claims from the public service offering.
- Preserved all seven supplied project names, descriptions, locations, LOD values, tags and project images; added category labels and filters based on the existing discipline data.
- Added requested software entries. Eight original image assets are retained; Autodesk Fabrication CADmep and RIB CostX are text-only because verified logo assets were not in the source archive.
- Rebuilt the project cards with accessible image elements and keyboard-operable lightbox controls.
- Replaced the contact form's fake success behavior with Netlify Forms markup, including a honeypot, required inquiry fields, file attachment input and a thank-you page.
- Updated SEO titles, descriptions, Open Graph metadata, homepage Organization structured data, navigation and Netlify security/cache headers.
- Removed the external Google Fonts import to reduce third-party requests.
- Fixed the missing `newforma.png` reference by removing the unrequested Newforma entry.

## Before publishing
1. **Production domain.** Already set to https://theaecnova.com (sitemap.xml, robots.txt, canonical and Open Graph tags).
2. **Deploy to Netlify and enable form detection.** Netlify Forms will not capture submissions when the files are only opened locally. Submit a real test inquiry after deployment and confirm that it appears in the Netlify Forms dashboard and that the email notification settings are configured.
3. **Check upload limits.** Confirm the file-size and file-type limits supported by the chosen Netlify plan and adjust the form instructions accordingly.
4. **Confirm contact details.** Verify the public email, telephone number and WhatsApp number before launch.
5. **Verify project permissions.** Confirm that the project names, images, descriptions and client references may be published. The terms page states that displayed project experience is not necessarily work contracted under THE AECNOVA.
6. **Legal review.** Have the privacy policy and terms reviewed for the actual business, data retention, file handling and jurisdictions served.
7. **Brand assets.** Supply official Autodesk Fabrication CADmep and RIB CostX logos if you want image logos instead of text-only software entries.
8. **Final QA.** Test the deployed site at desktop, tablet and mobile widths, all navigation links, contact form delivery, file upload, email links and WhatsApp link.

## Verification performed
- JavaScript syntax checks (`node --check`) pass for `config.js`, `main.js` and `icons.js`.
- Static scan found no missing local links or image/script references after changes.
- All seven project image files referenced by the project configuration exist.
- Project and software assets were inspected; project JPGs are relatively lightweight (under 200 KB each).
- A source scan found no obvious API-key/password/token patterns.
- Browser-based runtime QA was attempted but the local browser environment blocked local-file and localhost navigation. Therefore, visual rendering and deployed Netlify form delivery still require a real deployment test.

## Important boundaries
The site does not claim licensed engineering, design approval, formal certification, guaranteed code compliance, invented company history, employee counts, client metrics or project statistics. Standards are presented as project references subject to the applicable authority, project brief and professional review.
