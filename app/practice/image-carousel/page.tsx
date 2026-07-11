"use client";

import ImageCarousel from "./ImageCarousel";
import "./styles.scss";

const images = [
  { id: 1, imageUrl: "https://picsum.photos/id/101/600/350" },
  { id: 2, imageUrl: "https://picsum.photos/id/102/600/350" },
  { id: 3, imageUrl: "https://picsum.photos/id/103/600/350" },
];

export default function App() {
  return <ImageCarousel items={images} />;
}