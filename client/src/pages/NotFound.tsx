import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh]">

      <h1 className="text-8xl font-bold text-blue-600">
        404
      </h1>

      <p className="text-2xl mt-4 text-gray-700">
        Oops! Page Not Found
      </p>

      <Link
        to="/"
        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        Go to Dashboard
      </Link>

    </div>
  );
};

export default NotFound;