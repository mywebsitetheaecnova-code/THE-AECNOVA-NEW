/* =====================================================================
   THE AECNOVA — SITE CONTENT CONFIGURATION
   =====================================================================
   This is the ONLY file you should need to edit to update the website's
   content. No coding knowledge required — just edit the text between
   the quotes ("   "), being careful not to delete commas or quote marks.

   After editing, save the file and refresh the website to see changes.

   Sections in this file:
   1. COMPANY   — name, tagline and positioning
   2. CONTACT   — email, phone, WhatsApp, social links
   3. SERVICES  — add/remove/edit/reorder freely
   4. SOFTWARE  — tools & platforms list
   5. MARKETS   — regions served
   6. PROJECTS  — relevant project experience cards
   7. PROCESS   — the 5-step workflow
   8. FAQS      — add/remove/edit/reorder freely
   9. TESTIMONIALS — leave empty ([]) until ready to use
   ===================================================================== */

window.AECNOVA_CONFIG = {

  // 1. COMPANY -----------------------------------------------------------
  company: {
    name: "THE AECNOVA",
    shortName: "THE AECNOVA",
    tagline: "MEPF BIM & CAD Solutions",
    description: "THE AECNOVA is an MEPF-focused BIM and CAD services provider supporting contractors, engineering firms, consultants and AEC teams with professional modeling, drafting, coordination and construction documentation.",
    year: "2026"
  },

  // 2. CONTACT -------------------------------------------------------------
  contact: {
    email: "theaecnova@gmail.com",
    phoneDisplay: "+91 98115 16929",
    // Used for WhatsApp links — country code + number, no spaces or symbols
    whatsappNumber: "919811516929",
    whatsappMessage: "Hello THE AECNOVA, I would like to discuss an MEPF BIM/CAD project. I would like to share the project requirements and request a quotation.",
    linkedinCompany: "https://www.linkedin.com/company/aecnova/",
    // Leave as "#" until the contact form has a real submission destination configured
    formEndpoint: "#"
  },

  // 3. SERVICES --------------------------------------------------------------
  // To add a service: copy one block below (from { to }), paste it, edit the text.
  // To remove: delete the whole { ... } block. To reorder: cut/paste blocks.
  // "icon" refers to a simple built-in icon name — see icons.js for available names.
  services: [
    {
      id: "mep-bim-modeling",
      group: "MEPF BIM Modeling",
      icon: "cube",
      title: "MEPF BIM Modeling",
      short: "Disciplined Revit modeling for coordinated MEPF systems and construction-focused project delivery.",
      points: [
        "HVAC BIM Modeling",
        "Plumbing BIM Modeling",
        "Fire Protection / Firefighting BIM Modeling",
        "Electrical BIM Modeling",
        "Process Piping Modeling",
        "Equipment and Plant Room Modeling",
        "Pipe Rack Modeling",
        "Rooftop Plant Coordination"
      ]
    },
    {
      id: "mep-cad-services",
      group: "MEPF CAD Services",
      icon: "pencil-ruler",
      title: "MEPF CAD Services",
      short: "Clear, consistent 2D MEPF drafting and drawing production based on project information and markups.",
      points: [
        "MEPF CAD Drafting",
        "HVAC Drafting",
        "Plumbing Drafting",
        "Firefighting Drafting",
        "Electrical Drafting",
        "2D CAD to 3D BIM Conversion",
        "Construction Drawing Production"
      ]
    },
    {
      id: "bim-coordination",
      group: "BIM Coordination & VDC",
      icon: "layers",
      title: "BIM Coordination & VDC",
      short: "Multidisciplinary model coordination, clash review and constructability-focused coordination support.",
      points: [
        "Multidisciplinary BIM Coordination",
        "Clash Detection & Resolution",
        "Navisworks Coordination",
        "Constructability Reviews",
        "Architectural & Structural Coordination",
        "Model Auditing and QA/QC"
      ]
    },
    {
      id: "construction-documentation",
      group: "Construction Documentation",
      icon: "document",
      title: "Construction Documentation",
      short: "Model- and CAD-based drawing packages organized for coordination, fabrication and site execution.",
      points: [
        "MEPF Shop Drawings",
        "Fabrication Drawings",
        "Coordination Drawings",
        "As-Built Drawings",
        "Redline Updates",
        "Construction Documentation",
        "Quantity Take-Off Support"
      ]
    },
    {
      id: "engineering-support",
      group: "Engineering Support",
      icon: "calculator",
      title: "Engineering Support",
      short: "Technical MEPF production support informed by system understanding, drawing review and project requirements.",
      points: [
        "Plumbing System Understanding",
        "Water Supply and Drainage Systems",
        "HVAC System Coordination",
        "Fire Protection System Coordination",
        "Equipment Placement",
        "Technical Drawing Reviews",
        "MEPF Estimation Support"
      ]
    },
    {
      id: "ai-drawing-analysis",
      group: "AI-Powered Drawing Analysis",
      icon: "target",
      title: "AI-Powered Drawing Analysis & Error Detection",
      short: "AI-assisted review of MEPF drawings and models to catch errors, omissions and inconsistencies before they reach site.",
      points: [
        "AI-assisted drawing review",
        "Error and omission detection",
        "Drawing-to-drawing consistency checks",
        "Model vs. drawing comparison",
        "Missing tags, sizes and annotations check",
        "Issue reports with marked-up findings"
      ]
    },
    {
      id: "scan-to-bim",
      group: "Scan to BIM",
      icon: "compass",
      title: "Scan to BIM",
      short: "Point cloud to Revit MEPF models for existing buildings, retrofits and as-built documentation.",
      points: [
        "Point cloud to Revit modeling",
        "Existing-condition MEPF models",
        "As-built model creation",
        "Retrofit and renovation support",
        "Point cloud based clash checking"
      ]
    },
    {
      id: "parametric-revit-families",
      group: "Parametric Revit Families",
      icon: "toolkit",
      title: "Parametric Revit Family Creation",
      short: "Custom parametric MEPF Revit families built to project and manufacturer requirements, ready to load and use.",
      points: [
        "Parametric Revit family creation",
        "MEPF equipment, fittings and fixtures",
        "Manufacturer-based family development",
        "Nested and shared parameters",
        "Type catalogs and family types",
        "Connectors and system-ready families"
      ]
    }
  ],

  // 4. SOFTWARE --------------------------------------------------------------
  software: [
    "Autodesk Revit", "AutoCAD", "Navisworks Manage", "Autodesk Construction Cloud (ACC)",
    "Autodesk Forma", "Dynamo", "Bluebeam Revu", "Microsoft Excel", "Autodesk Fabrication CADmep", "RIB CostX"
  ],

  // 5. MARKETS -------------------------------------------------------------
  markets: {
    regions: ["United States", "United Arab Emirates", "Saudi Arabia", "Qatar", "Other GCC Countries", "United Kingdom", "Canada", "Australia", "Global AEC markets"]
  },

  // 6. PROJECTS ------------------------------------------------------------
  // "image" left as null shows an elegant placeholder — replace with a file path once you have images.
  // "role" and "software" are optional — leave as "" to hide that line on the card.
  projects: [
    {
      id: "liquidia-process-facility",
      name: "Liquidia Process Facility",
      location: "USA",
      discipline: "Pharmaceutical / Process Facility",
      category: "Healthcare & Pharmaceutical",
      role: "MEPF BIM Coordinator",
      software: "Revit, Navisworks",
      lod: "LOD 400",
      tags: ["HVAC Coordination", "Plumbing Modeling", "Navisworks Review", "Shop & Spool Drawings", "Weld & BOM Schedules"],
      description: "Full MEPF coordination for a pharmaceutical process facility, covering HVAC ductwork and hydronic piping, domestic plumbing, and fabrication-ready pipe shop and spool drawings. Federated models were coordinated in Navisworks to resolve clashes ahead of installation, with shop and spool drawings and weld/BOM schedules extracted directly from the model.",
      image: "liquidia-process-facility.jpg"
    },
    {
      id: "data-centre-mep",
      name: "Data Centre MEPF",
      location: "USA",
      discipline: "Data Centre",
      category: "Data Centers",
      role: "MEPF BIM Engineer",
      software: "Revit, Navisworks",
      lod: "LOD 350",
      tags: ["HVAC & Chilled Water", "Cable Tray Coordination", "High-Density Clash Detection"],
      description: "Modeling and coordination of mechanical and electrical systems across a hyperscale data hall, including chilled-water piping, cable tray containment and CRAC/CRAH duct distribution, organized to keep clash detection fast and accurate in a congested ceiling void.",
      image: "data-centre-mep.jpg"
    },
    {
      id: "al-wajh-airport",
      name: "Al Wajh Airport — As-Built Modeling",
      location: "Saudi Arabia",
      discipline: "Infrastructure",
      category: "Airport & Infrastructure",
      role: "Model LOD 500",
      software: "Revit, Navisworks",
      lod: "LOD 500",
      tags: ["As-Built Modeling", "HVAC Model Update", "Plumbing Model Update", "Fire Model Updates"],
      description: "LOD 500 as-built model and as-built drawings prepared for MEPF services on the Al Wajh Airport project, per the shared BIM Execution Plan (BEP).",
      image: "al-wajh-airport.jpg"
    },
    {
      id: "bcso-sheriff-office",
      name: "BCSO Sheriff Office",
      location: "USA",
      discipline: "Commercial",
      category: "Commercial",
      role: "3D Model",
      software: "Revit, Navisworks",
      lod: "",
      tags: ["HVAC Modeling", "Plumbing Modeling", "Fire Modeling", "Structural Modeling", "Architectural Modeling", "Shop Drawing"],
      description: "Developed architectural, structural, plumbing and firefighting BIM models to US standards, supporting multidisciplinary coordination for accurate MEPF integration and constructible design delivery.",
      image: "bcso-sheriff-office.jpg"
    },
    {
      id: "novo-qc-facility",
      name: "Novo QC Facility — Full MEPF Coordination",
      location: "USA",
      discipline: "Pharmaceutical",
      category: "Healthcare & Pharmaceutical",
      role: "BIM Coordinator",
      software: "Revit, Navisworks",
      lod: "LOD 400",
      tags: ["Catwalk & Pipe Rack Coordination", "HVAC Distribution", "Process Plumbing", "Clash Resolution"],
      description: "End-to-end MEPF fabrication modeling and coordination for a pharmaceutical quality-control facility, including rooftop plant, pipe rack and catwalk routing, HVAC distribution and process plumbing, with close coordination in congested catwalk zones.",
      image: "novo-qc-facility.jpg"
    },
    {
      id: "hrh-villa-electrical",
      name: "HRH Villa Electrical Shop Drawing Package",
      location: "UAE",
      discipline: "Residential",
      category: "Residential",
      role: "Electrical BIM Support",
      software: "Revit, AutoCAD",
      lod: "",
      tags: ["CCTV & Security Routing", "ICT / Structured Cabling", "Conduit & Containment Detailing", "Site-Ready Shop Drawings"],
      description: "Preparation of coordinated electrical and ICT shop drawings for a residential development, covering CCTV and cabling routes, security and low-voltage rack rooms, and structured cabling pathways, issued with clear conduit sizing and containment callouts.",
      image: "hrh-villa-electrical.jpg"
    },
    {
      id: "carlyle-four-seasons",
      name: "Carlyle & Four Seasons — AutoCAD Drafting",
      location: "UAE",
      discipline: "Residential",
      category: "Residential",
      role: "AutoCAD Design & Drafting",
      software: "AutoCAD",
      lod: "",
      tags: ["Firefighting", "Water Supply", "Drainage", "AutoCAD Drafting"],
      description: "Prepared detailed firefighting, water supply and drainage layouts for residential units and basements, interpreting consultant markups to produce accurate, construction-ready drawings in AutoCAD.",
      image: "carlyle-four-seasons.jpg"
    }
  ],
  projectsNote: "Selected professional project experience demonstrating relevant MEPF BIM and documentation capabilities.",

  // 7. PROCESS -------------------------------------------------------------
  process: [
    { step: "01", title: "Understand", description: "Review project requirements, drawings, models, scope and client standards." },
    { step: "02", title: "Plan", description: "Define deliverables, workflow, coordination requirements and project priorities." },
    { step: "03", title: "Develop", description: "Produce MEPF BIM models, CAD drawings and required documentation." },
    { step: "04", title: "Coordinate & Review", description: "Review coordination, model quality, drawing consistency and project requirements." },
    { step: "05", title: "Deliver", description: "Provide organized, accurate and project-ready deliverables." }
  ],

  // 8. FAQS ------------------------------------------------------------------
  faqs: [
    { q: "What MEPF BIM services do you provide?", a: "We provide MEPF BIM modeling, CAD drafting, coordination, construction documentation, shop and spool drawings, and MEPF quantity takeoff / BOQ support." },
    { q: "Do you provide Revit MEPF modeling?", a: "Yes. Services include HVAC, plumbing, fire protection, electrical, process piping, equipment and plant room modeling, pipe racks and rooftop plant coordination." },
    { q: "Can you convert CAD drawings into BIM models?", a: "Yes, we convert existing 2D CAD drawings into coordinated Revit MEPF models." },
    { q: "What LOD can you support?", a: "LOD 200–500, depending on project requirements." },
    { q: "Do you provide BIM coordination?", a: "Yes, including Navisworks-based coordination and clash review." },
    { q: "Do you provide construction/shop drawings?", a: "Yes. Support includes MEPF shop, fabrication, coordination and as-built drawings, redline updates and construction documentation." },
    { q: "Do you provide shop and spool drawings?", a: "Yes." },
    { q: "Do you provide MEPF quantity takeoff and BOQ?", a: "Yes." },
    { q: "Can your team work with US project standards?", a: "Our workflows can be aligned with applicable project codes, standards, client requirements and BIM specifications." },
    { q: "Do you support GCC projects?", a: "Yes. We support projects across the United States, GCC countries, Canada, the United Kingdom, Australia and other international markets. Our services are delivered remotely, with project-specific workflows and coordination tailored to client requirements and applicable regional standards." },
    { q: "How can I request a quote?", a: "Use the WhatsApp button on this site or fill out the contact form, and we'll get back to you with next steps." }
  ],

  // 9. TESTIMONIALS ------------------------------------------------------
  // Leave this empty until you have real client testimonials to add.
  // Format when ready: { quote: "...", name: "...", role: "...", company: "..." }
  testimonials: []

};
