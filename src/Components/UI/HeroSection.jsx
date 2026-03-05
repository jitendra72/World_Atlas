import { GoArrowRight } from "react-icons/go";

export const HeroSection = () => {
  return (
    <>
      <main class="bg-white p-8 h-[90%] ">
        <div class="pt-20 flex items-center justify-center text-white">
          <div class="max-w-[900px] flex items-center justify-center gap-20  flex-col md:flex-row text-black">
            <div class="">
              <h1 class="text-4xl font-semibold mb-4">
                Explore the World, One Country at a Time.
              </h1>
              <p class="text-[18px] mb-6">
                Discover the history, culture, and beauty of every nation. Sort,
                search, and filter through countries to find the details you
                need.
              </p>
              <button className="flex items-center justify-center bg-blue-500 text-white px-4 py-1 rounded-[40px]">
                <span className="mx-3">Start Exploring</span>
                <GoArrowRight className="align-middle" />
              </button>
            </div>
            <div class="w-full mt-6">
              <img
                src="/Images/world.png"
                alt="world is beauty"
                class="w-[360px] h-[200px] rounded-lg"
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
