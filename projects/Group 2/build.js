const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType, VerticalAlign,
} = require("docx");

// ---- Layout constants (US Letter, 1" margins) ----
const CONTENT_WIDTH = 9360;
const COL_ITEM = 2600;
const COL_ANSWER = CONTENT_WIDTH - COL_ITEM; // 6760

const cellBorder = { style: BorderStyle.SINGLE, size: 1, color: "BFBFBF" };
const cellBorders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

function headerCell(text, width) {
  return new TableCell({
    borders: cellBorders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: "1F4E79", type: ShadingType.CLEAR },
    margins: cellMargins,
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, color: "FFFFFF" })] })],
  });
}

function itemCell(text) {
  return new TableCell({
    borders: cellBorders,
    width: { size: COL_ITEM, type: WidthType.DXA },
    shading: { fill: "EAF1F8", type: ShadingType.CLEAR },
    margins: cellMargins,
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ children: [new TextRun({ text, bold: true })] })],
  });
}

function answerCell(text) {
  // text may be a string or array of strings (each its own paragraph)
  const lines = Array.isArray(text) ? text : [text];
  return new TableCell({
    borders: cellBorders,
    width: { size: COL_ANSWER, type: WidthType.DXA },
    margins: cellMargins,
    children: lines.map(l => new Paragraph({ children: [new TextRun(l)] })),
  });
}

function frameworkTable(rows) {
  const tableRows = [
    new TableRow({
      tableHeader: true,
      children: [headerCell("Item", COL_ITEM), headerCell("Answer", COL_ANSWER)],
    }),
    ...rows.map(([item, answer]) =>
      new TableRow({ children: [itemCell(item), answerCell(answer)] })
    ),
  ];
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [COL_ITEM, COL_ANSWER],
    rows: tableRows,
  });
}

// ---------- Content ----------
const ITEMS = [
  "Framework name",
  "What problem does it solve?",
  "Common components/features",
  "Who uses it?",
  "Example websites/projects",
  "When would developers choose it?",
];

const bootstrap = [
  [ITEMS[0], "Bootstrap"],
  [ITEMS[1], "Bootstrap solves the problem of building responsive, mobile-first websites quickly without writing large amounts of CSS from scratch. It provides a tested, cross-browser-consistent set of styles and a 12-column grid system so developers do not have to reinvent common layout and component patterns or worry about inconsistencies between browsers."],
  [ITEMS[2], [
    "Responsive 12-column grid system and flexbox utilities for layout.",
    "Pre-styled components: navbars, buttons, cards, modals, carousels, dropdowns, alerts, forms, and tables.",
    "Utility classes for spacing, colours, typography, and display.",
    "Optional JavaScript plugins (built on its own JS) for interactivity, plus theming via Sass variables.",
  ]],
  [ITEMS[3], "Front-end and full-stack developers, students, startups, internal business/admin tools, and large enterprises building dashboards or content sites. It is especially popular with teams that want a familiar, well-documented standard."],
  [ITEMS[4], "Originally created at Twitter (now X). Widely used for admin dashboards, internal tools, and many small-to-medium business sites and prototypes; numerous WordPress and corporate themes are built on it."],
  [ITEMS[5], "Choose Bootstrap when you need to build a functional, responsive site or prototype fast, want a large library of ready-made components, have a team already familiar with it, or value extensive documentation and community support over a fully unique visual style."],
];

const tailwind = [
  [ITEMS[0], "Tailwind CSS"],
  [ITEMS[1], "Tailwind solves the problem of writing and maintaining custom CSS at scale. Instead of pre-built components, it provides low-level utility classes that you compose directly in your markup, giving the design freedom of custom CSS while avoiding bloated, hard-to-maintain stylesheets and naming struggles."],
  [ITEMS[2], [
    "Utility-first classes for spacing, colour, typography, flexbox, grid, borders, and more.",
    "A configurable design system (theme) defined in tailwind.config.js for colours, fonts, and breakpoints.",
    "Responsive, hover, focus, and dark-mode variants applied directly via class prefixes.",
    "A build/JIT compiler that purges unused classes for very small production CSS files.",
  ]],
  [ITEMS[3], "Modern front-end developers and teams, especially those using component frameworks like React, Vue, and Next.js. Popular with startups, design-focused teams, and developers who want a custom look without writing traditional CSS files."],
  [ITEMS[4], "Used widely across modern web apps and marketing sites; the makers also produce Tailwind UI and the Headless UI library. Many React/Next.js and Vue projects, SaaS landing pages, and developer tools adopt it."],
  [ITEMS[5], "Choose Tailwind when you want a custom, distinctive design but still want to work fast, when building component-based apps where styles live next to markup, and when a team wants a consistent design system with minimal final CSS. It suits projects that would feel constrained by Bootstrap's ready-made look."],
];

const foundation = [
  [ITEMS[0], "Foundation (Foundation for Sites by ZURB / now community-maintained)"],
  [ITEMS[1], "Foundation solves the same core problem as Bootstrap—building responsive, mobile-first sites quickly—but with an emphasis on flexibility, accessibility, and professional/enterprise needs. It gives a robust, semantic, highly customisable framework for sites and HTML email."],
  [ITEMS[2], [
    "Responsive flexbox/XY grid system and mobile-first breakpoints.",
    "Components: navigation, buttons, forms, cards, modals (Reveal), Orbit slider, accordions, and tabs.",
    "Accessibility-focused features and ARIA support built in.",
    "Foundation for Emails for building responsive HTML email, plus Sass-based customisation.",
  ]],
  [ITEMS[3], "Agencies, designers, and enterprise teams who need a customisable, accessible framework; developers building responsive HTML emails; and projects that want more semantic, less opinionated defaults than Bootstrap."],
  [ITEMS[4], "Created by the ZURB design agency and used on many agency and enterprise client sites; Foundation for Emails is widely used by companies sending responsive marketing emails. Historically adopted by brands seeking customisable, accessible designs."],
  [ITEMS[5], "Choose Foundation when you need a flexible, accessible, and highly customisable framework, when building responsive HTML emails, or when you want a more semantic, less visually opinionated starting point than Bootstrap and your team is comfortable with Sass customisation."],
];

// ---------- Section 2 ----------
const scenarios = [
  {
    title: "Scenario 1 — Online store prototype in 2 weeks",
    rec: "Recommendation: Use a styling framework (e.g., Bootstrap or Tailwind).",
    body: "With only two weeks to deliver a working prototype, speed is the priority. A styling framework provides ready-made, responsive components such as product cards, navigation bars, buttons, and forms, so the team can assemble a professional-looking store without writing CSS from scratch. The cross-browser consistency and documentation reduce debugging time and let developers focus on functionality like the cart and checkout flow. Since it is a prototype, a slightly generic look is an acceptable trade-off for meeting the deadline. Custom CSS would be too slow and risky for such a tight timeframe.",
  },
  {
    title: "Scenario 2 — Luxury brand wanting a unique design",
    rec: "Recommendation: Use Custom CSS (optionally with a utility tool like Tailwind for speed).",
    body: "A luxury brand depends on a distinctive, memorable identity, so the design must be unique and pixel-perfect rather than resembling a standard template. Custom CSS gives full control over typography, spacing, animations, and bespoke layouts that express the brand. Component frameworks like Bootstrap impose a recognisable default look that can make a premium site feel generic. If the team wants custom freedom while still working efficiently, Tailwind is a good middle ground because it offers low-level utilities without forcing a pre-built appearance. The extra development time is justified by the brand's need to stand out.",
  },
  {
    title: "Scenario 3 — Government site needing consistent buttons and forms across many pages",
    rec: "Recommendation: Use a styling framework (or an established design system).",
    body: "Consistency across many pages and contributors is the key requirement, and a styling framework enforces a single, shared set of styles for buttons, forms, and other components. This guarantees that elements look and behave the same site-wide, which is essential for a large government website maintained by multiple developers. Frameworks also tend to include accessibility features, which are usually mandatory for public-sector sites. Reusing standardised components reduces long-term maintenance and prevents visual drift between pages. (In practice, many governments use a dedicated design system built on these same principles, such as the GOV.UK or U.S. Web Design System.)",
  },
];

// ---------- Build document ----------
const children = [];

children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 60 },
  children: [new TextRun({ text: "FED — Week 11 HBL Assignment", bold: true, size: 36 })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 240 },
  children: [new TextRun({ text: "CSS Styling Frameworks: Research & Group Project Scenarios", size: 24, color: "595959" })],
}));

// Section 1
children.push(new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [new TextRun("Section 1 — Framework Research Tables")],
}));
children.push(new Paragraph({
  spacing: { after: 120 },
  children: [new TextRun("The following tables summarise three popular CSS styling frameworks.")],
}));

const frameworks = [
  ["Bootstrap", bootstrap],
  ["Tailwind CSS", tailwind],
  ["Foundation", foundation],
];

for (const [name, rows] of frameworks) {
  children.push(new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun(name)],
  }));
  children.push(frameworkTable(rows));
  children.push(new Paragraph({ spacing: { after: 160 }, children: [new TextRun("")] }));
}

// Section 2
children.push(new Paragraph({
  heading: HeadingLevel.HEADING_1,
  pageBreakBefore: true,
  children: [new TextRun("Section 2 — Group Project Scenarios")],
}));
children.push(new Paragraph({
  spacing: { after: 120 },
  children: [new TextRun("Each scenario below gives a clear recommendation followed by a short explanation.")],
}));

for (const s of scenarios) {
  children.push(new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun(s.title)],
  }));
  children.push(new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text: s.rec, bold: true, color: "1F4E79" })],
  }));
  children.push(new Paragraph({
    spacing: { after: 200 },
    children: [new TextRun(s.body)],
  }));
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 30, bold: true, font: "Arial", color: "1F4E79" },
        paragraph: { spacing: { before: 240, after: 160 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: "2E5496" },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 1 } },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
      },
    },
    children,
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("C:/Users/aravi/FED_Wk11_HBL.docx", buffer);
  console.log("Wrote FED_Wk11_HBL.docx (" + buffer.length + " bytes)");
});
