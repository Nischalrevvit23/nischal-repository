import React from "react";

function Sewaharu() {
  // Array of image URLs
  const images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0UbSaak-wun5U6ozMdTfesOIjrKpUzGq70Q&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT38UuSIuEYp5XClSjFr0xsbl5s9ws74rzRzQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR55TpUeCTshSYInviYyUGXBX7mbIR5zEtE8w&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrfNLP9Qg2lyOro8JxDKrDNDzf-luZZUd56w&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnWQVK6UZOguSTzWye7AgbEx1ElYPfnPassw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGujBTjFr-SaRlkXH1FWL8YrpAHCPSBRLFMA&s"
  ];

  return (
    <div className="max-w-7xl mx-auto min-h-screen flex items-center justify-center px-6 py-12 bg-gray-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
        {images.map((src, index) => (
          <div
            key={index}
            className="h-[260px] rounded-3xl overflow-hidden shadow-xl bg-white transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={src}
              alt={`Image ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sewaharu;
