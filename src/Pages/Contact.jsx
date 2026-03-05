import React from "react";

const Contact = () => {
  const handleFormSubmit = (formData) => {

    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  };
  return (
    <>
      <div class="pt-12 flex justify-center bg-slate-500 items-center min-h-screen ">
        <section class="p-8  rounded-lg  max-w-md w-full">
          <h2 class="text-3xl font-semibold text-white text-center mb-8">
            Contact Us
          </h2>

          <form action={handleFormSubmit} method="POST" class="space-y-6">
            <div>
              <input
                type="text"
                name="username"
                placeholder="Enter your name"
                class="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                required
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                class="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                required
              />
            </div>

            <div>
              <textarea
                name="message"
                rows="6"
                placeholder="Enter your message"
                class="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                required
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                class="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                Send
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
};

export default Contact;
