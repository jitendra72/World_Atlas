import countryFacts from "../api/countryData.json";

const About = () => {
  return (
    <section className="bg-white flex items-center justify-center flex-col px-4 py-12">
      <h2 className="container-title text-3xl text-black font-semibold text-center mb-10">
        Here are the Interesting Facts
        <br />
        we,re proud of
      </h2>

      <div className="gradient-cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1100px] mx-auto">
        {countryFacts.map((country) => {
          const { id, countryName, capital, population, interestingFact } =
            country;
          return (
            <div className="card" key={id}>
              <div className="container-card bg-gray-700 text-white p-4 rounded-lg shadow-lg hover:shadow-2xl transform hover:translate-y-2 transition-all duration-300 w-[360px] h-[220px]">
                <p className="card-title text-[16px] font-bold mb-4">
                  {countryName}
                </p>
                <p className="text-md mb-2">
                  <span className="font-semibold">Capital:</span> {capital}
                </p>
                <p className="text-md mb-2">
                  <span className="font-semibold">Population:</span>{" "}
                  {population}
                </p>
                <p className="text-md mb-2">
                  <span className="font-semibold">Interesting Fact:</span>{" "}
                  {interestingFact}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default About;
