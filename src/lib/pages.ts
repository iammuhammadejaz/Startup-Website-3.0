import type { Metadata } from "next";
import cuts from "@/lib/cuts.json";
import { site } from "@/lib/site";
import sizes from "@/lib/work-sizes.json";

// Every service page is built from this file. Edit the words here.
export type Photo = { src: string; alt: string; w: number; h: number; cover?: boolean; sample?: boolean };
export type ServicePage = {
  /** Matches the option in the quote form. */
  product: string;
  menu: string;
  path: string;
  kind: "patch" | "artwork";
  tint: string;
  title: string;
  /** Longer title for search results and browser tabs. */
  searchTitle?: string;
  description: string;
  h1: string;
  intro: string;
  hero?: Photo;
  /** Live tool shown on this page. */
  tool?: "vector" | "digitizing";
  facts: [string, string][];
  choicesTitle: string;
  choices: [string, string][];
  goodFor: string[];
  /** When a different service is the better buy. */
  instead: [string, string][];
  photosTitle?: string;
  photos: Photo[];
  faqs: [string, string][];
};

export const cut = (name: keyof typeof cuts, alt: string): Photo => ({ src: `/cut/${name}.webp`, alt, w: cuts[name][0], h: cuts[name][1] });

/** A picture from the portfolio, in public/work. */
export const work = (name: keyof typeof sizes, alt: string): Photo => ({ src: `/work/${name}.webp`, alt, w: sizes[name][0], h: sizes[name][1], cover: name.startsWith("graphic-design/") });

export const sample = (name: string, alt: string, w: number, h: number, cover = false): Photo => ({ src: `/sample/${name}.webp`, alt, w, h, cover, sample: true });

const standard: [string, string][] = [
  ["Minimum order", site.minimum],
  ["Delivery", `${site.turnaround}, shipping included`],
  ["Quote and mockup", "Free"],
  ["Shipping", "Worldwide"],
];
const patch = (slug: string) => `/services/custom-patches/${slug}`;
const embroidered = patch("embroidered-patches"), pvc = patch("pvc-patches"), chenille = patch("chenille-patches"),
  leather = patch("leather-patches"), woven = patch("woven-patches"), sublimation = patch("sublimation-patches"), dtf = patch("dtf-sheets"),
  digitizing = "/services/digitizing", vector = "/services/vector-art", graphic = "/services/graphic-design";

export const pages: ServicePage[] = [
  {
    product: "Embroidered patches", menu: "Embroidered patches", path: embroidered, kind: "patch", tint: "#ffd0dc",
    title: "Custom Embroidered Patches", searchTitle: "Custom Embroidered Patches, 10 Piece Minimum", description: "Custom embroidered patches stitched from your logo or sketch. Choose the shape, border and backing. Minimum order 10 pieces, with a free quote and mockup.",
    h1: "Custom embroidered patches",
    intro: "Your logo, name or artwork stitched in raised thread on fabric. It's the classic patch: textured, hard-wearing and right at home on uniforms, jackets and hats.",
    hero: work("embroidery/wild-and-free", "Embroidered “Wild & Free” tiger patch with bright flowers"),
    facts: standard,
    choicesTitle: "Pick your border",
    choices: [
      ["Merrowed", "A thick, rounded edge. Best on simple shapes such as circles and rectangles."],
      ["Satin stitch", "A sleek stitched edge that can follow detailed or custom shapes."],
      ["Laser cut", "A sharp, heat-sealed edge for intricate outlines."],
      ["Hot cut", "A smooth, flat edge sealed with heat so irregular shapes don't fray."],
    ],
    goodFor: ["Work and team uniforms", "Jackets, hats and bags", "Clubs, events and merch", "Bold logos and lettering"],
    instead: [[woven, "Your design has tiny text or very fine lines"], [sublimation, "You want to show a photo or smooth color fades"]],
    photosTitle: "What it can look like",
    photos: [
      work("embroidery/parrot", "Embroidered parrot in a striped shirt and bow tie"),
      work("embroidery/tiger-glasses", "Embroidered tiger in round glasses and a striped sweater"),
      work("embroidery/rooster", "Embroidered rooster in bright feathers and a bow"),
    ],
    faqs: [      ["What is the minimum order?", `The minimum is ${site.minimum}. You can order more at any time, and it helps to tell us the full quantity you have in mind so we can include the right price in your quote.`],
      ["How long do they take?", `Your patches arrive in ${site.turnaround} after you approve the design, production and shipping included. If you have an event or a launch date, put it in the quote form. Rush orders are available on request, and we'll tell you what's possible before you commit.`],
      ["Can I send my own design?", "Yes. Send finished artwork, a logo or even a rough sketch. We turn it into an embroidery file and show you a preview before we stitch anything, so you can ask for changes to the colors, size or lettering first."],
      ["Which backings can I choose?", "Iron-on, sew-on, hook and loop, or peel and stick. Iron-on is the most popular. Sew-on lasts longest on clothes that are washed often, while hook and loop lets you swap patches on and off."],
    ],
  },
  {
    product: "PVC patches", menu: "PVC patches", path: pvc, kind: "patch", tint: "#bfeaee",
    title: "Custom PVC Patches", searchTitle: "Custom PVC Patches in 2D and 3D", description: "Custom PVC patches in 2D or 3D, molded in any shape and color. Waterproof, flexible and ready for outdoor and tactical gear. Free quote and mockup.",
    h1: "Custom PVC patches",
    intro: "Soft, flexible PVC molded into raised shapes you can feel. It's waterproof and won't fray, so it suits gear that lives outdoors.",
    hero: work("pvc/basecamp", "Round “Basecamp Trail Gear” PVC patch with a deer skull and desert"),
    facts: standard,
    choicesTitle: "Make it yours",
    choices: [
      ["2D", "Flat, stepped layers with clean edges. Great for logos and lettering."],
      ["3D", "Sculpted, rounded surfaces for more depth."],
      ["Any shape", "Molded to your outline, not limited to circles and squares."],
      ["Custom colors", "Vibrant solid colors matched to your design."],
    ],
    goodFor: ["Tactical and military-style gear", "Backpacks and outdoor equipment", "Jackets and hats", "Branded promotional items"],
    instead: [[embroidered, "You want the traditional stitched look"], [sublimation, "Your design has photos or color fades"]],
    photosTitle: "What it can look like",
    photos: [
      work("pvc/explore-more", "“Explore More” PVC patch with mountains"),
      work("pvc/freedom-eagle", "“Freedom” PVC patch with an eagle"),
      work("pvc/game-on", "“Game On” PVC patch with a controller"),
    ],
    faqs: [      ["What are PVC patches made of?", "They're made from soft, durable PVC plastic. It's waterproof and flexible, so the patch bends with the jacket or bag it's attached to. The design is molded in raised layers instead of being stitched."],
      ["Can I choose the shape and color?", "Yes. PVC can be molded into almost any shape, in custom colors matched to your design. You can keep it 2D with flat, clean layers or go 3D for rounded, sculpted detail. We'll show you the layout in your mockup before production."],
      ["Are they suitable for outdoor use?", "Yes. PVC is weather-resistant and waterproof, and it has no threads to fray. That makes it a popular choice for backpacks, jackets, tactical gear and anything else that gets wet or dirty."],
      ["How do they attach?", "All backings are available: iron-on, sew-on, hook and loop, or peel and stick. Iron-on is the most popular, and hook and loop is a common choice for uniforms and gear."],
    ],
  },
  {
    product: "Chenille patches", menu: "Chenille patches", path: chenille, kind: "patch", tint: "#ffe28f",
    title: "Custom Chenille Patches", searchTitle: "Custom Chenille Patches for Varsity Jackets", description: "Custom chenille patches with a soft, fuzzy varsity finish. Letters, mascots and names for letterman jackets, teams and fashion. Free quote and mockup.",
    h1: "Custom chenille patches",
    intro: "Looped yarn gives chenille its soft, fuzzy, varsity-jacket look. It's made for big letters, mascots and designs that should stand out from across the room.",
    hero: work("chenille/wilderness-wolf", "“Wilderness” chenille shield patch with a snarling wolf"),
    facts: standard,
    choicesTitle: "Build up the texture",
    choices: [
      ["Chenille yarn", "Soft, raised loops in the colors you choose."],
      ["Felt or twill base", "A clean background that frames the yarn."],
      ["Felt layers", "Stack a second color behind the design for a bold outline."],
      ["Embroidered details", "Stitched outlines and text where yarn is too thick."],
    ],
    goodFor: ["Letterman and varsity jackets", "Schools, teams and clubs", "Sweaters and streetwear", "Large letters, numbers and mascots"],
    instead: [[embroidered, "Your patch is small or has a lot of detail"], [woven, "Your design relies on small text"]],
    photosTitle: "What it can look like",
    photos: [
      work("chenille/letter-a", "Black and gold letter A chenille patch"),
      work("chenille/good-vibes", "“Good Vibes” chenille patch with a crown"),
      work("chenille/smiley", "Smiley face in sunglasses chenille patch"),
    ],
    faqs: [      ["Which designs work best?", "Bold, simple ones: letters, numbers, mascots and graphics without too much small detail. The yarn is thick, so it needs room to show its texture. If your design has fine parts, we can stitch those in embroidery and keep the chenille for the larger areas."],
      ["Can you add embroidery or felt?", "Yes. We often combine chenille with embroidery or layers of felt. Felt gives the design a clean outline in a second color, and embroidery is ideal for names, dates and small text. Your mockup will show how the layers fit together."],
      ["Which backings can I choose?", "Iron-on, sew-on, hook and loop, or peel and stick. Iron-on is the most popular. For letterman jackets and anything that's worn or washed a lot, sew-on is the most secure."],
      ["How durable are they?", "They're made for regular wear and washing when cared for properly, especially when sewn on. To keep the yarn soft and full, turn the garment inside out, wash it cold on a gentle cycle and let it air dry."],
    ],
  },
  {
    product: "Leather patches", menu: "Leather patches", path: leather, kind: "patch", tint: "#f0dcc6",
    title: "Custom Leather Patches", searchTitle: "Custom Leather Patches for Hats and Bags", description: "Custom leather patches in genuine or faux leather, laser engraved and cut to shape. For hats, jeans, jackets and bags. Free quote and mockup.",
    h1: "Custom leather patches",
    intro: "Genuine or faux leather with your logo laser engraved into it. A simple way to make a hat, a bag or a pair of jeans feel premium.",
    hero: work("leather/northwoods", "Round “Northwoods Outpost” leather patch with a howling wolf and stitched edge"),
    facts: standard,
    choicesTitle: "Choose your finish",
    choices: [
      ["Laser engraved", "Crisp, burned-in lines for logos and text."],
      ["Laser cut", "Clean edges, cut to the shape of your design."],
      ["Engraved border", "A line or rope border that frames your design."],
      ["Stitched edge", "A row of stitching around the outside."],
    ],
    goodFor: ["Caps and beanies", "Denim jackets and jeans", "Bags and accessories", "Simple, one-color logos"],
    instead: [[embroidered, "You need several bright colors"], [pvc, "It will spend its life in the rain"]],
    photosTitle: "What it can look like",
    photos: [
      work("leather/grizzly-trail", "Oval leather patch with a bear in the mountains"),
      work("leather/sailboat", "Round tan leather patch with a sailboat"),
      work("leather/cactus", "Round leather patch with a cactus at sunrise"),
    ],
    faqs: [      ["Is it real leather?", "It's your choice. We offer genuine leather, which has a natural grain and varies slightly from piece to piece, and synthetic (faux) leather, which looks more even and can suit a smaller budget. Tell us which you prefer and we'll quote for it."],
      ["Which colors can I choose?", "Brown, tan, black, grey and more. Custom dyeing may be available on request. Darker marks usually stand out well on tan and brown, and we can show you how your logo looks on a color before you decide."],
      ["How do they attach?", "Iron-on, sew-on, hook and loop, or peel and stick. Iron-on is the most popular. Sewing is the most secure option for hats, jeans and bags that get daily use."],
      ["Can I add my logo or text?", "Yes. We laser engrave it into the leather. Simple logos with clear lines tend to look best. Engraving shows your design in one dark tone, so if you need several colors, an embroidered or PVC patch is a better choice. Send us your logo and we'll tell you how it will look."],
    ],
  },
  {
    product: "Woven patches", menu: "Woven patches", path: woven, kind: "patch", tint: "#dfe8d8",
    title: "Custom Woven Patches", searchTitle: "Custom Woven Patches for Fine Detail", description: "Custom woven patches with a flat, smooth finish that keeps small text and fine detail readable. Free quote and mockup, shipped worldwide.",
    h1: "Custom woven patches",
    intro: "Fine threads woven flat, so the design is part of the fabric. When embroidery would blur the small print, woven keeps it readable.",
    hero: work("woven/explore-the-wild", "Round “Explore the Wild” woven patch with a hawk over mountains"),
    facts: standard,
    choicesTitle: "What sets woven apart",
    choices: [
      ["Fine detail", "Thinner threads hold small text and thin lines."],
      ["Flat finish", "Smooth and light, with no raised stitching."],
      ["Any shape", "Cut to the outline that suits your design."],
      ["Your choice of backing", "Iron-on, sew-on, hook and loop, or peel and stick."],
    ],
    goodFor: ["Logos with small lettering", "Detailed crests and badges", "Lightweight clothing", "Labels and branding"],
    instead: [[embroidered, "You want raised, textured thread"], [sublimation, "You want photos or smooth color fades"]],
    photosTitle: "What it can look like",
    photos: [
      work("woven/tall-ship", "Round woven patch with a tall ship"),
      work("woven/samurai", "Round woven patch with a samurai mask and blossom"),
      work("woven/astronaut", "Shield woven patch with an astronaut"),
    ],
    faqs: [      ["What's the difference between woven and embroidered?", "Embroidery adds raised thread on top of fabric, so you can feel the design. Woven patches are made from thinner threads woven flat, so they're smoother, lighter and better at showing fine detail. Choose woven for small text, and embroidery for texture."],
      ["What is the minimum order?", `The minimum is ${site.minimum}. Your patches arrive in ${site.turnaround} after you approve the design, production and shipping included. Tell us how many you need and we'll include the price in your quote.`],
      ["Which backings can I choose?", "Iron-on, sew-on, hook and loop, or peel and stick. Iron-on is the most popular. Tell us what the patch is for and we'll recommend one."],
      ["Can I choose the shape and size?", "Yes. Circles, squares, shields and custom outlines are all possible. Send us the shape and size you need and we'll show it in your mockup. If your design has very small text, we'll tell you when a slightly larger patch would read better."],
      ["Can I see a sample first?", "Yes. We make a sample patch and send you photos of it for free, so you can check the colors, size and detail before the full order goes ahead. If you'd like the sample in your hands, you only pay the shipping. Just ask for it in the quote form."],
    ],
  },
  {
    product: "Sublimation patches", menu: "Sublimation patches", path: sublimation, kind: "patch", tint: "#dcd6ff",
    title: "Custom Sublimation Patches", searchTitle: "Custom Sublimation Patches, Full Color", description: "Custom sublimation patches with full-color printing for photos, gradients and detailed art. The ink becomes part of the fabric. Free quote and mockup.",
    h1: "Custom sublimation patches",
    intro: "Heat turns special inks into part of the fabric, so you get full color, photos and smooth fades that thread can't copy.",
    hero: work("sublimation/aurora-wolf", "Sublimation patch of a howling wolf under the northern lights"),
    facts: standard,
    choicesTitle: "What you can print",
    choices: [
      ["Photos", "Portraits, pets and places, printed in full color."],
      ["Gradients", "Smooth fades from one color to the next."],
      ["Detailed illustration", "Fine lines and shading from your original art."],
      ["Any shape and size", "Finished to suit your design."],
    ],
    goodFor: ["Photographic designs", "Artwork with many colors", "Events and band merch", "Illustrators and artists"],
    instead: [[embroidered, "You want texture you can feel"], [dtf, "You want the print directly on a shirt, not on a patch"]],
    photosTitle: "What it can look like",
    photos: [
      work("sublimation/flag-eagle", "Eagle and American flag sublimation patch"),
      work("sublimation/tree-of-life", "Glowing tree with deep roots sublimation patch"),
      work("sublimation/galaxy-star", "Star-shaped galaxy sublimation patch"),
    ],
    faqs: [      ["What are sublimation patches?", "They're full-color designs printed into fabric using heat and special inks. The surface stays smooth because there's no stitching in the design itself. That makes them a good way to turn a photo or a painting into a patch."],
      ["Are they durable?", "Yes. The ink becomes part of the fabric instead of sitting on top of it, so the design doesn't crack or peel. Sewing the patch on gives the strongest hold if the item will be washed often."],
      ["Which designs suit them best?", "Detailed, colorful or photographic designs that would be hard to stitch, such as portraits, landscapes and artwork with smooth color fades. Send the largest, sharpest image you have, because a clear original gives a clear print."],
      ["Which backings can I choose?", "Iron-on, sew-on, hook and loop, or peel and stick. Iron-on is quick for casual wear, sew-on lasts longest, and peel and stick works for short events and displays. Tell us how you'll use the patch and we'll help you pick."],
    ],
  },
  {
    product: "DTF sheets", menu: "DTF sheets", path: dtf, kind: "patch", tint: "#ffd9c4",
    title: "Custom DTF Transfer Sheets", description: "Custom direct-to-film (DTF) transfer sheets printed in full color from your artwork, ready to heat press onto many fabrics. Get a free quote.",
    h1: "Custom DTF sheets",
    intro: "Your artwork printed on film, ready to heat press onto T‑shirts and other clothing. Full color, flexible, and no stitching needed.",
    hero: work("dtf/phoenix-tee", "Phoenix DTF transfer on a green T-shirt and cap"),
    facts: [["Minimum order", site.dtf.minimum], ["Delivery", `${site.dtf.turnaround}, shipping included`], ["Quote", "Free"], ["Shipping", "Worldwide"]],
    choicesTitle: "How DTF works",
    choices: [
      ["Print", "We print your design onto a special film."],
      ["Press", "You press it onto the garment with heat."],
      ["Peel", "Take the film away and the print stays on the fabric."],
      ["Wear", "The finished print is thin and flexible."],
    ],
    goodFor: ["T‑shirts and hoodies", "Many different fabrics", "Colorful, detailed artwork", "Shops that press their own clothing"],
    instead: [[embroidered, "You want a stitched badge with texture"], [sublimation, "You want a printed patch you can sew on"]],
    photosTitle: "What it can look like",
    photos: [
      work("dtf/butterfly-tee", "Butterfly DTF transfer on a pink T-shirt and cap"),
      work("dtf/boombox-tee", "Boombox DTF transfer on a beige T-shirt and cap"),
      work("dtf/dragon-tee", "Red dragon DTF transfer on a blue T-shirt and cap"),
    ],
    faqs: [      ["What is the minimum order, and how long does it take?", `The minimum is ${site.dtf.minimum}. DTF sheets arrive in ${site.dtf.turnaround} after you approve the design, production and shipping included. If you're working to a deadline, add it to the quote form so we can check it before you order.`],
      ["What does DTF stand for?", "It stands for direct to film. We print your design onto a special film, and you transfer it to the fabric with heat. Once the film is peeled away, only the print stays on the garment."],
      ["Which fabrics can I use?", "DTF works on many fabrics, including cotton, polyester and blends, in both light and dark colors. Tell us what you're printing on and we'll check it's suitable. It's always worth testing one piece before you press a full batch."],
      ["What do I need to apply them?", "A heat press gives the most reliable result because it holds an even temperature and pressure across the whole design. A home iron can heat unevenly, which may leave edges loose. Ask us for the pressing details when you order."],
      ["Which file should I send?", "A PNG with a transparent background or a vector file is ideal. Tell us the size you want each design printed, too. If you only have a rough or blurry image, send it anyway and we can prepare it for printing."],
    ],
  },
  {
    product: "Digitizing", menu: "Digitizing", path: digitizing, kind: "artwork", tint: "#bfeaee", tool: "digitizing",
    title: "Embroidery Digitizing Service", searchTitle: "Embroidery Digitizing in 2–4 Hours", description: "Embroidery digitizing from your logo or artwork, typically delivered in 2–4 hours. DST, EMB, PES, JEF and more. 2 rounds of revisions included, and a free quote.",
    h1: "Embroidery digitizing",
    intro: "We turn your logo or artwork into a stitch file your embroidery machine can read. A digitizer sets the stitch types, directions and density, so it sews out cleanly.",
    hero: work("digitizing/tiger", "Digitized tiger framed by flames"),
    facts: [["Turnaround", "2–4 hours"], ["Formats", "DST, EMB, PES, JEF"], ["Revisions", "2 rounds included"], ["Quote", "Free"]],
    choicesTitle: "What we digitize",
    choices: [
      ["Left chest logos", "Small, tidy files for shirts and polos."],
      ["Caps", "Built for the curve and seam of a hat."],
      ["Jacket backs", "Large designs planned to sew efficiently."],
      ["3D puff", "Raised lettering stitched over foam."],
      ["Appliqué", "Fabric pieces stitched in for bold, layered looks."],
      ["Chenille and patches", "Files made for chenille machines and patch production."],
    ],
    goodFor: ["Embroidery shops", "Clothing brands", "Promotional product sellers", "Anyone with an embroidery machine"],
    instead: [[embroidered, "You want finished patches, not a file"], [vector, "You need a clean file for printing"]],
    photos: [
      work("digitizing/tiger", "Digitized tiger framed by flames"),
      work("digitizing/peacock", "Digitized peacock with open feathers"),
      work("digitizing/samurai-helmet", "Digitized samurai helmet with maple leaves"),
      work("digitizing/butterfly", "Digitized butterfly in bright colors"),
    ],
    faqs: [      ["How fast is it?", "We typically deliver digitized files within 2–4 hours. Large or very detailed designs, such as full jacket backs, can need more time. If you have a deadline, tell us when you send the artwork and we'll confirm it."],
      ["Which formats do you provide?", "All major machine formats, such as DST, EMB, PES and JEF. If you're not sure which one you need, tell us the make and model of your embroidery machine and we'll send the right file. Ask if you need another format."],
      ["Can I ask for changes?", "Yes. Up to 2 rounds of revisions are included. Once you've run a test stitch-out, tell us what you'd like adjusted, or send a photo of it. That helps us see exactly how the file behaves on your fabric."],
      ["What should I tell you?", "The finished size, the fabric, where the design will go and which machine format you need. These details matter because a small logo on a stretchy polo is built differently from a large one on a jacket. Thread colors are helpful, too."],
    ],
  },
  {
    product: "Vector art", menu: "Vector art", path: vector, kind: "artwork", tint: "#ffe28f", tool: "vector",
    title: "Vector Art Conversion Service", searchTitle: "Vector Art Conversion in 2–4 Hours", description: "We redraw blurry logos and low-resolution images as clean vector art, typically in 2–4 hours. AI, EPS, PDF, CDR and more. Get a free quote.",
    h1: "Vector art conversion",
    intro: "Send a blurry logo, a photo or a sketch. We redraw it as clean vector art that stays sharp on a business card or a billboard.",
    hero: work("vector/koi", "Vector koi fish leaping from waves"),
    facts: [["Turnaround", "2–4 hours"], ["Formats", "AI, EPS, PDF, CDR"], ["Revisions", "2 rounds included"], ["Quote", "Free"]],
    choicesTitle: "What we can redraw",
    choices: [
      ["Blurry logos", "Rebuilt with clean curves and solid colors."],
      ["Sketches", "Hand drawings turned into finished line art."],
      ["Detailed illustration", "Complex artwork redrawn for print."],
      ["Print-ready files", "Prepared for screen printing, signs and embroidery."],
    ],
    goodFor: ["Screen printers and sign makers", "Lost original logo files", "Large-format printing", "Preparing art for patches"],
    instead: [[digitizing, "You need a file for an embroidery machine"], [graphic, "You need a new design, not a redraw"]],
    photos: [
      work("vector/dragon", "Vector dragon with cherry blossom"),
      work("vector/wolf-shield", "Vector wolf on a mountain shield"),
      work("vector/koi", "Vector koi fish leaping from waves"),
      work("vector/phoenix", "Vector phoenix with spread wings"),
    ],
    faqs: [      ["How fast is it?", "We typically deliver vector files within 2–4 hours. Very detailed illustrations can need more time than a simple logo. If you're working to a print deadline, tell us when you send the image and we'll confirm it."],
      ["Which formats do you provide?", "AI, EPS, PDF, CDR, JPG, PNG and more on request. Vector formats such as AI, EPS and PDF can be scaled to any size without losing quality. If a printer has asked you for something specific, pass on their requirements and we'll match them."],
      ["Can I ask for changes?", "Yes. Up to 2 rounds of revisions are included. Check the shapes, colors and spelling when you get the file, then send us a list or a marked-up screenshot of anything you'd like changed."],
      ["What can I send you?", "Almost anything we can see clearly: a photo, a screenshot, a scan or a sketch. The bigger the image, the better, because small details are easier to redraw accurately. If parts are hard to read, tell us what they should say."],
    ],
  },
  {
    product: "Graphic design", menu: "Graphic design", path: graphic, kind: "artwork", tint: "#dcd6ff",
    title: "Graphic Design Service", searchTitle: "Logo and Graphic Design Services", description: "Logo design, banners, posters, packaging, flyers and social media graphics made from your brief. Basic designs usually take 1–3 days. Free quote.",
    h1: "Graphic design",
    intro: "No artwork yet? Tell us about your brand and what you need. We'll design it from scratch and supply it ready to print or post.",
    hero: work("graphic-design/terravita", "Brand design for a coffee roastery, with the logo on mugs, a T-shirt, a shop wall and business cards"),
    facts: [["Turnaround", "1–3 days, detailed projects up to a week"], ["Formats", "AI, PDF, PNG, SVG"], ["Revisions", "2 rounds included"], ["Quote", "Free"]],
    choicesTitle: "What we design",
    choices: [
      ["Logos", "A mark that works on a patch, a sign and a phone."],
      ["Banners and posters", "Large pieces for events, shops and campaigns."],
      ["Packaging", "Boxes, labels and tags for your products."],
      ["Social media", "Posts and graphics that match your brand."],
      ["Flyers and brochures", "Clear layouts, ready to print."],
      ["Illustration and wraps", "Custom drawings and vehicle graphics."],
    ],
    goodFor: ["New businesses", "Rebrands", "Product launches", "Events and promotions"],
    instead: [[vector, "You have a logo that only needs cleaning up"], [embroidered, "Your design is ready to become a patch"]],
    photosTitle: "What it can look like",
    photos: [
      work("graphic-design/lumina", "Green and gold brand design for a lighting studio"),
      work("graphic-design/orion", "Navy and gold brand design for an audio company"),
      work("graphic-design/aerox", "Blue and lime brand design for an aerospace company"),
      work("graphic-design/valo", "Soft green brand design for a wellness spa"),
    ],
    faqs: [      ["What if I don't know what I want?", "That's fine. Tell us about your business, who your customers are and any designs you like. We can then suggest ideas, styles and colors based on your brand or industry, and you choose the direction."],
      ["Is the work original?", "Yes. We design from scratch for your brand and audience, not from a ready-made template. The more you tell us about what makes your business different, the more personal the result will be."],
      ["Can I ask for changes?", "Yes. Up to 2 rounds of revisions are included. It helps to be specific, for example \"make the name larger\" or \"try a darker blue\". If several people need to approve it, collect their comments and send them together."],
      ["Which files will I get?", "Usually AI, PDF, PNG, JPG and SVG. That covers printing, websites and social media. Keep the AI or SVG file safe, because it's the one to use for large prints. Tell us if you need something else."],
    ],
  },
];

export const patchPages = pages.filter((p) => p.kind === "patch");
export const artworkPages = pages.filter((p) => p.kind === "artwork");
export const pageFor = (product: string) => pages.find((p) => p.product === product)!;

/** Picture shown when a page is shared. Made by tools/share-pages.mjs. */
export const shareImage = (path: string, alt: string) => ({ url: `/share/${path.split("/").pop()}.jpg`, width: 1200, height: 630, alt });

export function metadataFor(page: ServicePage): Metadata {
  const title = `${page.searchTitle ?? page.title} | Patch Makers`;
  return {
    title, description: page.description, alternates: { canonical: page.path }, robots: { index: true },
    openGraph: { title, description: page.description, url: page.path, type: "website", images: [shareImage(page.path, `${page.title} by Patch Makers`)] },
  };
}

export const home = "/";
export const workPath = "/our-work";

export const artworkSteps = [
  ["Send your file", "A logo, photo or sketch. Add the size and the format you need."],
  ["Get a free quote", "We check the artwork and confirm the price and delivery time."],
  ["We do the work", "A designer prepares your file by hand."],
  ["Download and use it", "We email the finished file. Tell us if anything needs changing."],
];
