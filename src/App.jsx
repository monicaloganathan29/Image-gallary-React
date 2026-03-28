import React from "react";
import ImageCard from "./ImageCard";
import "./App.css";

import one from "./assets/one.webp";
import two from "./assets/two.webp";
import three from "./assets/three.webp";
import four from "./assets/four.webp";
import five from "./assets/five.webp";
import six from "./assets/six.webp";

function App() {
  const images = [
    {
      id: 1,
      image: one,
      title: "Sunset Valley",
      description: "A beautiful sunset view with flowers and hills."
    },
    {
      id: 2,
      image: two,
      title: "Earth View",
      description: "A creative view of the Earth from space."
    },
    {
      id: 3,
      image: three,
      title: "Blue Beach",
      description: "A peaceful beach with blue sky and palm trees."
    },
    {
      id: 4,
      image: four,
      title: "Nature Path",
      description: "A calm natural pathway surrounded by greenery."
    },
    {
      id: 5,
      image: five,
      title: "Mountain Scene",
      description: "A scenic mountain landscape with fresh air."
    },
    {
      id: 6,
      image: six,
      title: "Waterfall Beauty",
      description: "A refreshing waterfall view in nature."
    }
  ];

  return (
    <>
      <div className="container">
        <h1 className="heading">Dynamic Image Gallery Using React</h1>

        <div className="gallery">
          {images.map((item) => (
            <ImageCard
              key={item.id}
              image={item.image}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;