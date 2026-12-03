import { image as managedImage } from "@/lib/images";
const pexels = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;
const IMAGE_MANIFEST = {
  hero: {
    file: managedImage("images_hero_feast_jpg"),
    alt: "A wood-fired feast of charred flatbread, roasted branzino and blistered tomatoes"
  },
  hearthChef: {
    file: managedImage("images_hearth_chef_jpg"),
    alt: "A chef pulling a cast-iron pan from the embers of the wood hearth"
  },
  diningRoom: { src: pexels(19503771), alt: "The dining room lit by candlelight and string lights" },
  diningRoomWide: { src: pexels(37307304), alt: "A warmly lit restaurant dining room" },
  tableCandles: { src: pexels(15945597), alt: "Wooden boards and candles on a restaurant table" },
  intimateTable: { src: pexels(2817462), alt: "A candlelit table set for two" },
  pastaHands: { src: pexels(11209143), alt: "Hands shaping fresh pasta on a flour-dusted board" },
  freshPasta: { src: pexels(4699961), alt: "Fresh pasta being made by hand" },
  veggiePizza: { src: pexels(33592995), alt: "A wood-fired vegetable flatbread on a rustic table" },
  grillPlatter: { src: pexels(33451420), alt: "A platter of charred vegetables and grilled meats" },
  dessert: { src: pexels(29259654), alt: "A dark chocolate dessert" },
  shishitos: { src: pexels(31460001), alt: "Charred shishito peppers" },
  ribeyeFlame: { src: pexels(36683019), alt: "A ribeye steak grilling over open flame" },
  gardenBoard: { src: pexels(37490817), alt: "Grilled vegetables on a wooden board" },
  charredBread: { src: pexels(22940117), alt: "Charred sourdough with tomatoes and radishes" },
  dessertBerries: { src: pexels(31815432), alt: "A chocolate dessert with raspberries" }
};
export {
  IMAGE_MANIFEST
};
