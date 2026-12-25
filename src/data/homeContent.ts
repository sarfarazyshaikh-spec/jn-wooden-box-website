import { IMAGES } from './siteConfig';

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Manufacturing Since 2008',
    description:
      'Over a decade and a half of hands-on industrial wooden packaging production from our workshop in Mira Road East, Mumbai.',
  },
  {
    number: '02',
    title: 'Built to Your Exact Dimensions',
    description:
      'We cut and assemble boxes in inches, feet, or millimetres based on your item size, weight, and loading requirements rather than forcing awkward stock sizes.',
  },
  {
    number: '03',
    title: 'Plywood & Solid Wood Options',
    description:
      'Select fully enclosed plywood panels, solid timber plank boxes, open-slat crates, or reinforced skid bases depending on your cargo and transit route.',
  },
  {
    number: '04',
    title: 'Heavy-Duty Machinery Protection',
    description:
      'Reinforced base runners, cross-battens, and internal wooden chocking help keep heavy machines and equipment steady during lifting and road transport.',
  },
  {
    number: '05',
    title: 'Single Custom & Bulk Enquiries',
    description:
      'Whether a procurement team needs one tailored machinery box or recurring batches of pallets and packing boxes, we quote transparently on every job.',
  },
  {
    number: '06',
    title: 'Direct Communication & Quotation',
    description:
      'Speak directly with the manufacturing team over phone or WhatsApp to finalize dimensions, construction details, and delivery scheduling quickly.',
  },
] as const;

export const MANUFACTURING_PROCESS = [
  {
    step: '01',
    title: 'Share Dimensions & Load',
    description:
      'Send length, width, height, approximate weight, quantity, and any drawing or photo via our enquiry form, phone, or WhatsApp.',
  },
  {
    step: '02',
    title: 'Construction & Quotation',
    description:
      'We recommend a suitable box style—plywood, solid plank, reinforced heavy-duty, or open crate—and provide a clear itemized quotation.',
  },
  {
    step: '03',
    title: 'Cutting & Timber Assembly',
    description:
      'Panels, corner posts, diagonal braces, and forklift skid runners are cut and assembled at our Mira Road East workshop.',
  },
  {
    step: '04',
    title: 'Inspection & Dispatch',
    description:
      'Finished boxes are checked against agreed dimensions and prepared for pickup or scheduled transport to your facility across MMR.',
  },
] as const;

export const INDUSTRIES_SERVED = [
  {
    title: 'Machinery Manufacturing',
    description:
      'Custom skid-base boxes and bolted timber enclosures suited for workshop machines, presses, pumps, and processing units.',
  },
  {
    title: 'Engineering Industries',
    description:
      'Made-to-measure packing for machined shafts, fabrications, valves, jigs, fixtures, and industrial assemblies.',
  },
  {
    title: 'Industrial Equipment',
    description:
      'Reinforced plank and plywood packing built to protect bulky equipment during crane lifting and road haulage.',
  },
  {
    title: 'Electrical Equipment',
    description:
      'Fully enclosed plywood boxes designed to shield control panels, switchgear, motors, and instrumentation units.',
  },
  {
    title: 'Automotive Components',
    description:
      'Batch-built wooden packing boxes and durable pallets suited for heavy metal components and sub-assemblies.',
  },
  {
    title: 'Manufacturing Factories',
    description:
      'Routine dispatch boxes, warehouse staging pallets, and protective crating for ongoing production lines.',
  },
  {
    title: 'Export Businesses',
    description:
      'Enclosed shipping boxes sized to shipment plans and freight-handling requirements for industrial consignments.',
  },
  {
    title: 'Industrial Logistics',
    description:
      'Forklift-accessible crates, pallets, and reinforced boxes supporting warehouse consolidation and regional distribution.',
  },
] as const;

export const GALLERY_ITEMS = [
  {
    id: 'warehouse-boxes',
    title: 'Custom Industrial Packing Boxes',
    category: 'Packing Boxes',
    spec: 'Skid base · Reinforced corners',
    image: IMAGES.heroWarehouse,
    alt: 'Industrial wooden packing boxes resting on timber skids — illustrative reference',
  },
  {
    id: 'machinery-crate',
    title: 'Machinery Skid-Base Enclosure',
    category: 'Machinery Packing',
    spec: 'Bolted timber runners · Cross-braced',
    image: IMAGES.machineryBox,
    alt: 'Machinery packing box with open front showing internal timber blocking — illustrative reference',
  },
  {
    id: 'plywood-box',
    title: 'Enclosed Plywood Packing Box',
    category: 'Plywood Boxes',
    spec: '6-sided sheet panel · Pine battens',
    image: IMAGES.plywoodBox,
    alt: 'Fully enclosed plywood box reinforced with solid wood battens — illustrative reference',
  },
  {
    id: 'heavy-crate',
    title: 'Slatted Heavy-Duty Wooden Crate',
    category: 'Wooden Crates',
    spec: 'Diagonal bracing · Open slat walls',
    image: IMAGES.heavyCrate,
    alt: 'Slatted industrial wooden crate with diagonal cross-bracing — illustrative reference',
  },
  {
    id: 'pallet-stack',
    title: 'Four-Way Industrial Pallets',
    category: 'Wooden Pallets',
    spec: 'Block stringer · Forklift entry',
    image: IMAGES.woodenPallets,
    alt: 'Neatly stacked industrial four-way wooden pallets — illustrative reference',
  },
  {
    id: 'workshop-assembly',
    title: 'Timber & Plywood Fabrication',
    category: 'Custom Work',
    spec: 'Cut to order · Strapping prep',
    image: IMAGES.workshop,
    alt: 'Raw timber planks, plywood panels, and partially assembled wooden boxes — illustrative reference',
  },
] as const;

export const HOME_FAQS = [
  {
    question: 'Do you manufacture wooden packing boxes in custom sizes?',
    answer:
      'Yes. All boxes, crates, and pallets are built to your specified internal or external dimensions in inches, feet, or millimetres, based on the approximate weight and handling needs of your goods.',
  },
  {
    question: 'Which areas do you supply from Mira Road East?',
    answer:
      'Our single manufacturing workshop is located in AG Nagar, MIDC, Mira Road East. From here we supply and deliver industrial wooden boxes across all of Mumbai, including Western and Central industrial pockets (Andheri MIDC, Marol, Saki Naka, Kandivali, Goregaon, Bhandup, Vikhroli, Ghatkopar, Chembur), the Vasai-Virar and Palghar belt (Vasai East, Waliv, Sativali, Boisar MIDC), Thane (Wagle Estate), Bhiwandi, Dombivli, Ambernath, and Navi Mumbai (TTC Industrial Area, Rabale, Mahape, Pawne, Turbhe, Taloja MIDC, Kalamboli, Panvel, and the JNPT corridor).',
  },
  {
    question: 'What information do you need to share a quotation?',
    answer:
      'To quote accurately, please share the box length, width, and height (with unit), approximate weight of the item, required quantity, preferred box type (plywood, plank, crate, or pallet), and delivery location. A rough sketch or product photo is also helpful.',
  },
  {
    question: 'What is the difference between a plywood box and an open wooden crate?',
    answer:
      'A plywood box is fully enclosed with smooth sheet panels framed by solid wood battens, offering complete outer protection from dust and side contact. An open wooden crate uses spaced timber planks with diagonal bracing, reducing weight while allowing visual inspection.',
  },
  {
    question: 'Do you handle both single machinery boxes and bulk industrial orders?',
    answer:
      'Yes. We accept enquiries for individual custom machinery packing boxes as well as repeat bulk quantities of packing boxes, crates, and wooden pallets for factories and procurement departments.',
  },
  {
    question: 'Do you provide ISPM-15 or heat-treatment certifications for export boxes?',
    answer:
      'We manufacture custom wooden and plywood shipping boxes to shipment dimensions and reinforcement specs. We do not claim ISPM-15 or heat-treatment certification on this site; please confirm any required phytosanitary or export compliance with your freight forwarder or inspection agency before ordering.',
  },
] as const;
