/* THE SHOP LIST. Edit this file to change what is for sale.
   price: number in dollars, or null to show "Price coming soon"
   size:  text such as "M", or "" to leave it out
   sold:  true puts a "Sold" tag on the piece and removes the cart button
   Names and descriptions are working copy written from the photos: confirm with Hailey. */
window.PRODUCTS = [
  { id: "butterfly-jacket", name: "Butterfly corduroy jacket", type: "clothing", price: null, size: "", sold: false,
    images: ["butterfly-jacket"], about: "Deep green corduroy with a blue tapestry butterfly across the back, and flowers climbing the sleeves." },
  { id: "giraffe-poncho", name: "Giraffe cable-knit poncho", type: "clothing", price: null, size: "", sold: false,
    images: ["giraffe-poncho"], about: "Three embroidered giraffes on a black tee, opened out with wide panels of marigold cable knit." },
  { id: "frida-denim", name: "Frida cropped denim", type: "clothing", price: null, size: "", sold: false,
    images: ["frida-denim-back", "frida-denim-front"], about: "Cropped denim with a portrait back panel, coral patches, botanical print and a raw fringed hem." },
  { id: "poem-denim", name: "Poem denim jacket", type: "clothing", price: null, size: "", sold: false,
    images: ["poem-denim-back", "poem-denim-front"], about: "Faded grey denim, cropped and frayed, pieced with upcycled ChocolaTree napkins. A poem runs down the back." },
  { id: "mission-flannel", name: "Butterfly mission flannel", type: "clothing", price: null, size: "", sold: false,
    images: ["mission-flannel"], about: "Lavender plaid flannel with cut-off sleeves and a round, raw-edged butterfly and caterpillar patch." },
  { id: "wild-things-shirt", name: "Wild Things flannel", type: "clothing", price: null, size: "", sold: false,
    images: ["wild-things-shirt"], about: "A storybook tee set into a bleached plaid flannel, collar and cuffs included." },
  { id: "split-plaid", name: "Split plaid poem shirt", type: "clothing", price: null, size: "", sold: false,
    images: ["split-plaid"], about: "Two flannels joined down the spine, one berry and one blush, held together by a zigzag-stitched poem." },
  { id: "fringe-tee", name: "Fringed poem tee", type: "clothing", price: null, size: "", sold: false,
    images: ["fringe-tee"], about: "A soft clay-pink cropped tee with a poem panel and a hand-cut fringe at the neck." },
  { id: "heart-painting", name: "Radiant heart", type: "paintings", price: null, size: "", sold: false,
    images: ["heart-painting"], about: "Original painting on canvas, signed HBH 2026. A pink heart, rayed like a sun, at the center of an open chest." },
  { id: "magenta-painting", name: "Magenta ripple", type: "paintings", price: null, size: "", sold: false,
    images: ["magenta-painting"], about: "Original painting on canvas. Bands of magenta, coral and black ripple out from the center over soft blue." },
  { id: "painted-record", name: "Painted record", type: "paintings", price: null, size: "", sold: false,
    images: ["painted-record"], about: "A lion in profile, painted in quick strokes of rust, gold and white on a vinyl record. Signed 2015." }
];

/* DETAILS FOR THE RAIL. Leave anything out and the site simply doesn't show it. Never guess: ask Hailey.
   measurements: "Chest 22 in, length 24 in"
   from / found / time: the origin card (what it was made from, where that was found, how long it took)
   hang:  "hanger", "clip" (paintings) or "photo" (a clipped print, for pieces with no hanger photo yet)
   views: one tag on a string per photo. For a before photo, add { img, w, h, label: "Before" }
   scale: size on the rail; neck: where the hook sits, in % from the left; drop: how far below the rail it starts;
   bare: true shows the whole hanger, for wide necks where it can be seen
   pins: on the clothesline, where each clothespin grips, as [% from the left, % from the top] of the first photo */
window.RAIL = {
  "butterfly-jacket": { pins: [[27, 11.5], [77, 10.6]], hang: "hanger", scale: .86, neck: 53, views: [{ img: "butterfly-jacket", w: 1000, h: 955, label: "Back" }] },
  "giraffe-poncho": { pins: [[25, 6.6], [76, 2.4]], hang: "hanger", scale: 1.06, neck: 51, views: [{ img: "giraffe-poncho", w: 644, h: 1000, label: "Front" }] },
  "frida-denim": { pins: [[27, 10], [72, 10.5]], hang: "hanger", scale: .75, neck: 50, views: [{ img: "frida-denim-back", w: 1000, h: 749, label: "Back" }, { img: "frida-denim-front", w: 1000, h: 829, label: "Front" }] },
  "heart-painting": { pins: [[12, .3], [88, .6]], hang: "clip", scale: .76, neck: 50, views: [{ img: "heart-painting", w: 1000, h: 946, label: "Front" }] },
  "poem-denim": { pins: [[25, 9.5], [75, 8.4]], hang: "hanger", scale: .98, neck: 50, from: "Grey denim and ChocolaTree cloth napkins", views: [{ img: "poem-denim-back", w: 851, h: 1000, label: "Back" }, { img: "poem-denim-front", w: 813, h: 1000, label: "Front" }] },
  "mission-flannel": { pins: [[25, 10.4], [75, 9.8]], hang: "hanger", scale: .96, neck: 50, views: [{ img: "mission-flannel", w: 753, h: 1000, label: "Back" }] },
  "painted-record": { pins: [[50, 0]], hang: "clip", scale: .66, neck: 50, views: [{ img: "painted-record", w: 990, h: 1000, label: "Front" }] },
  "wild-things-shirt": { pins: [[22, 13.6], [78, 16]], hang: "hanger", scale: .9, neck: 55, views: [{ img: "wild-things-shirt", w: 842, h: 1000, label: "Front" }] },
  "fringe-tee": { pins: [[20, 2.5], [77, 2]], hang: "hanger", bare: true, scale: .74, neck: 50, from: "A cotton tee and a ChocolaTree cloth napkin", views: [{ img: "fringe-tee", w: 1000, h: 924, label: "Front" }] },
  "split-plaid": { pins: [[50, 0]], hang: "photo", scale: .66, neck: 50, from: "Two flannel shirts and a ChocolaTree cloth napkin", views: [{ img: "split-plaid", w: 1000, h: 1000, label: "Back" }] },
  "magenta-painting": { pins: [[12, 0], [88, 0]], hang: "clip", scale: .7, neck: 50, views: [{ img: "magenta-painting", w: 1000, h: 990, label: "Front" }] }
};
