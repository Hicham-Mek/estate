import { assets } from "../assets/assets";
import { motion } from "framer-motion";
const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0, x: -100 }} 
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="container mx-auto flex flex-col justify-between items-center mt-8 py-4 px-6 md:px-20 lg:px-32 "
      id="About"
    >
      <h2 className="md:text-4xl text-xl font-bold">
        About{" "}
        <span className="md:text-4xl text-xl underline underline-offset-4 decoration-2  font-light ">
          Our Brand
        </span>
      </h2>
      <p className="md:text-lg text-base text-gray-600 mt-2 max-w-80 text-center">
        Passionate About Properties, Dedicated to Your Vision
      </p>
      <div className="container md:flex justify-between items-center gap-20 mt-8 ">
        <img
          className=" w-full sm:1/2 max-w-lg"
          src={assets.brand_img}
          alt="brand_img"
        />
        <div className="flex flex-col items-center md:items-start mt-10 ">
          <div className="grid grid-cols-2 gap:6 md:gap-15 w-full 2xl:pr-28">
            <div>
              <p className="text-4xl  font-medium">10+</p>
              <p className=" text-gray-700 text-base ">Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl  font-medium">12+</p>
              <p className=" text-gray-700 text-base ">Projects Completed</p>
            </div>
            <div>
              <p className="text-4xl  font-medium">20+</p>
              <p className=" text-gray-700 text-base ">Mn. Sq. Ft. Delivered</p>
            </div>
            <div>
              <p className="text-4xl font-medium ">25+</p>
              <p className=" text-gray-700 text-base ">Ongoing Projects</p>
            </div>
          </div>
          <p className="py-8  text-gray-700 text-lg max-w-lg">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
          <button
            className="bg-blue-600 rounded py-2 px-10 text-lg text-white cursor-pointer "
            type="button"
          >
            Learn more
          </button>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
