import { motion } from "framer-motion";
import { testimonialsData } from "../assets/assets";
import { assets } from "../assets/assets";

const Testimonials = () => {
  return (
    <motion.section
     initial={{ opacity: 0, x: -100 }} 
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="container mx-auto flex flex-col items-center mt-50 py-4 px-6 md:px-20 lg:px-32"
      id="Testimonials"
    >
      <h2 className="md:text-4xl text-xl font-bold">
        Customer{" "}
        <span className="underline underline-offset-4 decoration-2 font-light">
          Testimonials
        </span>
      </h2>
      <p className="md:text-lg text-base text-gray-600 mt-2 max-w-80 text-center my-8">
        Real Stories from Those Who Found Home with Us
      </p>
      <div className="flex flex-wrap justify-center">
        {testimonialsData.map((item, index) => (
          <div
            className="mx-8 my-4  w-100 shrink-0  shadow-md text-center px-8 py-10 border  border-gray-200 rounded"
            key={index}
          >
            <img
              className="w-25 mx-auto py-6"
              src={item.image}
              alt={item.alt}
            />
            <h2 className="text-2xl font-medium">{item.name}</h2>
            <h3 className="text-base text-gray-600">{item.title}</h3>
            <p className=" py-4 w-fit mx-auto">
              {Array.from({ length: item.rating }, (_, index) => (
                <img
                  key={index}
                  className="w-5 mx-0.5 inline-block"
                  src={assets.star_icon}
                  alt="star"
                />
              ))}
            </p>
            <p className="text-lg text-gray-500">{item.text}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Testimonials;
