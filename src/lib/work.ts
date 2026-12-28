import { pageFor, work, type Photo } from "@/lib/pages";
import type sizes from "@/lib/work-sizes.json";

export type Group = { id: string; type: string; title: string; path: string; items: Photo[] };

const group = (type: string, product: string, items: Photo[]): Group => ({ id: type.toLowerCase(), type, title: pageFor(product).menu, path: pageFor(product).path, items });

/**
 * Everything on the portfolio page. Pictures are in public/work, one folder per type.
 * The first picture of each type is shown largest, and the first five appear under
 * that type's button on the homepage.
 */
export const groups: Group[] = [
  group("Embroidered", "Embroidered patches", [
    work("embroidery/parrot", "Embroidered parrot in a striped shirt and bow tie"), work("embroidery/bless-your-heart", "Embroidered “Bless Your Heart” patch with a leopard-print edge"),
    work("embroidery/tiger-glasses", "Embroidered tiger in round glasses and a striped sweater"), work("embroidery/rooster", "Embroidered rooster in bright feathers and a bow"),
    work("embroidery/pumpkins", "Three embroidered patterned pumpkins"), work("embroidery/still-working-on-me", "Embroidered “He’s Still Working on Me” lettering"),
    work("embroidery/merry-christmas-tree", "Embroidered “Merry Christmas” patch with a blue tree"), work("embroidery/baller-mom", "Embroidered “Baller Mom” baseball patch"),
    work("embroidery/merry-christmas-letters", "Embroidered “Merry Christmas” in patterned letters"), work("embroidery/clown-seal", "Round embroidered patch of a clown with green hair"),
  ]),
  group("Chenille", "Chenille patches", [
    work("chenille/tiger", "Roaring tiger chenille patch"), work("chenille/letter-a", "Black and gold letter A chenille patch"),
    work("chenille/good-vibes", "“Good Vibes” chenille patch with a crown"), work("chenille/smiley", "Smiley face in sunglasses chenille patch"),
    work("chenille/number-23", "Red number 23 chenille patch"), work("chenille/explore", "“Explore” chenille patch with mountains and pine trees"),
    work("chenille/stay-real", "“Stay Real” script chenille patch"), work("chenille/army", "“Army” chenille patch with a star and stripes"),
    work("chenille/teddy-bear", "Teddy bear in sunglasses and a hoodie chenille patch"), work("chenille/skull", "White skull chenille patch"),
  ]),
  group("Sublimation", "Sublimation patches", [
    work("sublimation/hibiscus", "Red hibiscus flower sublimation patch"), work("sublimation/flag-eagle", "Eagle and American flag sublimation patch"),
    work("sublimation/tree-of-life", "Glowing tree with deep roots sublimation patch"), work("sublimation/galaxy-star", "Star-shaped galaxy sublimation patch"),
    work("sublimation/mountain-sunset", "Mountain sunset sublimation patch"), work("sublimation/graffiti-eagle", "Eagle on a graffiti pattern sublimation patch"),
    work("sublimation/eagle-shield", "Eagle shield sublimation patch"), work("sublimation/celestial-festival", "“Celestial Music Festival” sublimation patch"),
    work("sublimation/aurum-novae", "“Aurum Novae” sublimation patch with a crown"), work("sublimation/chemtrial", "Pilot in a gas mask sublimation patch"),
  ]),
  group("Leather", "Leather patches", [
    work("leather/northern-coast", "Round leather patch with an anchor and compass"), work("leather/grizzly-trail", "Oval leather patch with a bear in the mountains"),
    work("leather/westward-ranch", "Shield leather patch with a cowboy hat and horseshoe"), work("leather/sailboat", "Round tan leather patch with a sailboat"),
    work("leather/cactus", "Round leather patch with a cactus at sunrise"), work("leather/river-bend", "Leather patch with a leaping trout"),
    work("leather/wilderness-camp", "Leather patch with a tent and campfire"), work("leather/retro-mix", "Leather cassette tape patch"),
    work("leather/motorcycle", "Leather patch with a motorcycle"),
  ]),
  group("PVC", "PVC patches", [
    work("pvc/lion-crown", "Shield PVC patch with a crowned lion"), work("pvc/explore-more", "“Explore More” PVC patch with mountains"),
    work("pvc/freedom-eagle", "“Freedom” PVC patch with an eagle"), work("pvc/game-on", "“Game On” PVC patch with a controller"),
    work("pvc/route-66", "Route 66 PVC patch"), work("pvc/red-black-mask", "Round red and black mask PVC patch"),
    work("pvc/north-face", "The North Face PVC patch"), work("pvc/tactical-skull", "Round PVC patch with a skull in a helmet"),
    work("pvc/pubg", "PUBG PVC patch"), work("pvc/nike", "Nike PVC patch"),
  ]),
  group("Woven", "Woven patches", [
    work("woven/mountain-river", "Hexagon woven patch with a mountain river"), work("woven/tall-ship", "Round woven patch with a tall ship"),
    work("woven/samurai", "Round woven patch with a samurai mask and blossom"), work("woven/astronaut", "Shield woven patch with an astronaut"),
    work("woven/coffee", "Round woven patch with a cup of coffee"), work("woven/lion-crown", "Shield woven patch with a crowned lion"),
    work("woven/bald-eagle", "Diamond woven patch with a bald eagle"), work("woven/camp-night", "Oval woven patch with a tent at night"),
    work("woven/retro-mix", "Woven cassette tape patch"), work("woven/vintage-motorcycle", "Woven patch with a winged motorcycle"),
  ]),
  group("DTF", "DTF sheets", [
    work("dtf/phoenix-tee", "Phoenix DTF transfer on a green T-shirt and cap"), work("dtf/butterfly-tee", "Butterfly DTF transfer on a pink T-shirt and cap"),
    work("dtf/boombox-tee", "Boombox DTF transfer on a beige T-shirt and cap"), work("dtf/dragon-tee", "Red dragon DTF transfer on a blue T-shirt and cap"),
    work("dtf/lion-tee", "Lion DTF transfer on a maroon T-shirt and cap"), work("dtf/sun-moon-tee", "Sun and moon DTF transfer on a navy T-shirt and cap"),
    work("dtf/peacock-tee", "Peacock DTF transfer on a cream T-shirt and cap"), work("dtf/cobra-tee", "Cobra DTF transfer on a black T-shirt and cap"),
    work("dtf/bear-tee", "Bear DTF transfer on an olive T-shirt and cap"), work("dtf/anchor-compass-tee", "Anchor and compass DTF transfer on a gray T-shirt and cap"),
  ]),
  group("Digitizing", "Digitizing", [
    work("digitizing/tiger", "Digitized tiger framed by flames"), work("digitizing/peacock", "Digitized peacock with open feathers"),
    work("digitizing/samurai-helmet", "Digitized samurai helmet with maple leaves"), work("digitizing/butterfly", "Digitized butterfly in bright colors"),
    work("digitizing/toucan", "Digitized toucan"), work("digitizing/rose", "Digitized red rose"),
    work("digitizing/fox", "Digitized smiling fox"), work("digitizing/lion", "Digitized smiling lion"),
    work("digitizing/panda", "Digitized smiling panda"), work("digitizing/sunflower", "Digitized sunflower"),
  ]),
  group("Vector", "Vector art", [
    work("vector/dragon", "Vector dragon with cherry blossom"), work("vector/wolf-shield", "Vector wolf on a mountain shield"),
    work("vector/koi", "Vector koi fish leaping from waves"), work("vector/phoenix", "Vector phoenix with spread wings"),
    work("vector/panther", "Vector black panther with lightning bolts"),
    work("vector/lion-sugar-skull", "Vector lion with a sugar skull face"), work("vector/wolf-flames", "Vector wolf with flames"),
    work("vector/snake-rose", "Vector line art of a snake and rose"), work("vector/compass", "Vector compass with mountains and a river"),
    work("vector/fire-station-23", "Vector fire station emblem with a monkey firefighter"),
    work("vector/methodes", "Vector “Méthodes” design with a crown and swords"), work("vector/senior-story", "Vector “Senior Story 2024” design with cartoon toys"),
  ]),
];

const pick = (...names: (keyof typeof sizes)[]) => names.map((n) => groups.flatMap((g) => g.items).find((p) => p.src === `/work/${n}.webp`)!);

/** The homepage mix behind the "All" button, with every type included. */
export const featured = pick("chenille/tiger", "embroidery/parrot", "sublimation/hibiscus", "pvc/lion-crown", "woven/mountain-river",
  "digitizing/peacock", "leather/northern-coast", "embroidery/bless-your-heart", "dtf/phoenix-tee", "vector/koi",
  "chenille/good-vibes", "woven/samurai", "sublimation/galaxy-star", "vector/dragon", "embroidery/tiger-glasses");
