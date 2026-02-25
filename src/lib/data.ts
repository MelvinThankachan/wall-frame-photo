import type { WallListType } from "@/types/wall";

const walls: WallListType = [
  {
    id: "wall-1",
    name: "brown brick wall",
    imageSrc: "/images/walls/brown-brick-wall.webp",
  },
  {
    id: "wall-2",
    name: "white brick wall",
    imageSrc: "/images/walls/white-brick-wall.jpg",
  },
];

const frames = [
  {
    id: "frame-1",
    name: "modern black frame",
    imageSrc: "/images/frames/photo-frame.svg",
  },
];

const photos = [
  {
    id: "photo-1",
    name: "Tiger looking camera",
    imageSrc: "/images/photos/tiger-looking-with-open-mouth.jpg",
  },
  {
    id: "photo-2",
    name: "Tiger in nature",
    imageSrc: "/images/photos/amazing-bengal-tiger-nature.jpg",
  },
];

export { walls, frames, photos };
