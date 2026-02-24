import React from "react";

function Portfolio() {
  const projects = [
    {
      title: "Project One",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToChtyWb1ITDmtcs44k7SVUFgfbAfimRMFLw&s"
    },
    {
      title: "Project Two",
      image: "https://images.bikeexif.com/2014/03/building-a-cafe-racer-xs650-1.jpg"
    },
    {
      title: "Project Three",
      image: "https://preview.redd.it/modification-ideas-for-hunter-350-v0-abf2n1fmifbe1.jpg?width=640&crop=smart&auto=webp&s=25a21ecf974f85bee8051e997edcc3d75c7d205b"
    },
    {
      title: "Project Four",
      image: "https://i.pinimg.com/736x/bd/ac/71/bdac717de1ef1c67e5c00cdeab0d6c17.jpg"
    },
    {
      title: "Project Five",
      image: "https://www.rushlane.com/wp-content/uploads/2024/02/yamaha-xsr155cc-modified-scrambler-launch-price-4-887x887.jpg"
    },
    {
      title: "Project Six",
      image: "https://lecentvingtcinq.fr/cdn/shop/files/IMG_3781.jpg?v=1759607385&width=1946"
    }  
  ];

  return (
    <div className="max-w-7xl mx-auto min-h-screen flex items-center justify-center px-6 py-12 bg-gray-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
        {projects.map((project, index) => (
          <div
            key={index}
            className="relative h-[260px] rounded-3xl overflow-hidden shadow-xl bg-white transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl group"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white font-bold text-lg rounded-3xl">
              {project.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
