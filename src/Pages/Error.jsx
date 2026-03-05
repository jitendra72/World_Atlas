import { NavLink, useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div>
      <h1>Something went wrong!</h1>
      <p>{error?.message || "An unexpected error occurred"}</p>
      {error?.status && <p>Status: {error.status}</p>}
      <NavLink
        to="/"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded"
      >
        Go back
      </NavLink>
    </div>
  );
};

// Default export
export default Error;
