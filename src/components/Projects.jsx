import { projectsData } from "../assets/assets";
import { useRef } from "react";
import { motion } from "framer-motion";

const Projects = () => {
  const scrollContainerRef = useRef(); // Renamed for clarity

  const sliderRight = () => {
    // We target the container, not the individual cards
    scrollContainerRef.current.scrollTo({
      left: scrollContainerRef.current.scrollLeft + 300, // Adjust 300 to your card width
      behavior: 'smooth'
    });
  };

  const sliderLeft = () => {
    scrollContainerRef.current.scrollTo({
      left: scrollContainerRef.current.scrollLeft - 300,
      behavior: 'smooth'
    });
  };

  return (
    <motion.section
     initial={{ opacity: 0, x: 100 }} 
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    className="container mx-auto flex flex-col items-center mt-50 py-4 px-6 md:px-20 lg:px-32" id="Projects">
      <h2 className="md:text-4xl text-xl font-bold">
        Projects <span className="underline underline-offset-4 decoration-2 font-light">Completed</span>
      </h2>
      <p className="md:text-lg text-base text-gray-600 mt-2 max-w-80 text-center">
        Crafting Spaces, Building Legacies—Explore Our Portfolio
      </p>

      <div className="w-full">
        {/* Buttons */}
        <div className="flex justify-end gap-2  my-10">
          <button onClick={sliderLeft} className="p-3 bg-gray-300 rounded-full hover:bg-gray-400 transition">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button onClick={sliderRight} className="p-3 bg-gray-300 rounded-full hover:bg-gray-400 transition">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>

        {/* This is the container that scrolls */}
        <div 
          ref={scrollContainerRef} 
          className="flex gap-10 overflow-x-hidden scroll-smooth transition-all duration-500"
        >
          {projectsData.map((item, index) => (
            <div className="flex justify-center shrink-0 relative mb-12" key={index}>
              <img className="w-70 z-0" src={item.image} alt={item.title} />
              <div className="absolute -bottom-6 max-w-40 text-center bg-white shadow-md p-4 z-10">
                <h2 className="text-lg font-medium">{item.title}</h2>
                <p className="text-sm text-gray-600">
                  {item.price} | {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;