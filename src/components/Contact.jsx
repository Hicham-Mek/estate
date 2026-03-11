import { motion } from "framer-motion";
import { useState } from "react";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const htmlFormData = new htmlFormData(event.target);
    htmlFormData.append("access_key", "669a725b-15a0-4fdb-acf6-9f2bd88c1331");

    const response = await fetch("https://api.web3htmlForms.com/submit", {
      method: "POST",
      body: htmlFormData,
    });

    const data = await response.json();
    alert(data.message);
    setResult(data.success ? "Success!" : "Error");
  };
  return (
    <motion.section
      initial={{ opacity: 0, x: 100 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="container mx-auto flex flex-col items-center mt-50 py-4 px-6 md:px-20 lg:px-32"
      id="Projects"
    >
      <h2 className="md:text-4xl text-xl font-bold">
        Contact{" "}
        <span className="underline underline-offset-4 decoration-2 font-light">
          With Us
        </span>
      </h2>
      <p className="md:text-lg text-base text-gray-600 mt-2 max-w-80 text-center mb-22">
        Ready to Make a Move? Let’s Build Your Future Together
      </p>
      <form className="flex flex-col items-center text-sm" onSubmit={onSubmit}>
        <div className="flex flex-col md:flex-row items-center gap-8 w-88 md:w-175">
          <div className="w-full">
            <label className="text-black/70 text-lg" htmlFor="name">
              Your Name
            </label>
            <input
              className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-2 focus:border-gray-700"
              type="text"
              required
              name="Name"
              placeholder=" Your Name"
            />
          </div>
          <div className="w-full">
            <label className="text-black/70 text-lg " htmlFor="name">
              Your Email
            </label>
            <input
              className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-2 focus:border-gray-700"
              type="email"
              name="Email"
              required
              placeholder="Your Email"
            />
          </div>
        </div>

        <div className="mt-6 w-88 md:w-175">
          <label className="text-black/70 text-lg" htmlFor="name">
            Message
          </label>
          <textarea
            className="w-full mt-2 p-2 h-40 border border-gray-500/30 rounded resize-none outline-none focus:border-2 focus:border-gray-700"
            required
            placeholder=" Message"
            name="Message"
          ></textarea>
        </div>

        <button
          type="submit"
          className="mt-5 bg-indigo-600 text-white h-12 w-56 px-4 rounded active:scale-95 transition cursor-pointer "
        >
          {result ? result : "Send Message"}
        </button>
      </form>
    </motion.section>
  );
};

export default Contact;
