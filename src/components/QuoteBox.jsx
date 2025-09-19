import { useSelector, useDispatch } from "react-redux";
import { fetchRandomQuote } from "../redux/actions";
import { useEffect } from "react";

const QuoteBox = () => {
  const loading = useSelector((state) => state.loading);
  const quote = useSelector((state) => state.quote);
  const error = useSelector((state) => state.error);

  const dispatch = useDispatch();

  // Fetch first quote on load
  useEffect(() => {
    dispatch(fetchRandomQuote());
  }, [dispatch]);

  return (
    <div className="bg-white shadow-md rounded-lg p-6 text-center max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">✨ Random Quote Generator</h2>

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {quote && (
        <blockquote className="mb-4">
          <p className="italic text-gray-700">"{quote.text}"</p>
          <footer className="mt-2 text-gray-500">
            – {quote.author || "Unknown"}
          </footer>
        </blockquote>
      )}

      <button
        onClick={() => dispatch(fetchRandomQuote())}
        className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
      >
        Get New Quote
      </button>
    </div>
  );
};

export default QuoteBox;
