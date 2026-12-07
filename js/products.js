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
    images: ["painted-record"], about: "A wild animal in profile, painted in quick strokes of rust, gold and white on a vinyl record. Signed 2015." }
];
