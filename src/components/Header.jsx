import Navbar from "./Navbar";
import { motion } from "framer-motion";
const Header = () => {
  return (
    <div
      className="min-h-screen overflow-hidden bg-cover bg-center flex items-center mb-4  "
      style={{ backgroundImage: "url('/header_img.png')" }}
    >
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        transition={{ duration: 1.5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 "
      >
        <h2 className="text-white text-5xl sm:text-6xl md:text-[82px] inline-block font-bold max-w-3xl pt-20   ">
          Explore homes that fit your dreams
        </h2>
        <div className="space-x-6 mt-16">
          <button
            className="border border-white rounded py-3 px-8 text-white text-lg mr-6   cursor-pointer"
            type="button"
          >
            Projects
          </button>
          <button
            className="bg-blue-500 rounded py-3 px-8 text-lg text-white  cursor-pointer"
            type="button"
          >
            Contact Us
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Header;
