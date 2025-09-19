// redux/actions.js

export const FETCH_QUOTE_REQUEST = "FETCH_QUOTE_REQUEST";
export const FETCH_QUOTE_SUCCESS = "FETCH_QUOTE_SUCCESS";
export const FETCH_QUOTE_FAILURE = "FETCH_QUOTE_FAILURE";

const fetchQuoteRequest = () => ({
  type: FETCH_QUOTE_REQUEST
});
const fetchQuoteSuccess = (quote) => ({
  type: FETCH_QUOTE_SUCCESS,
  payload: quote
});
const fetchQuoteFailure = (error) => ({
  type: FETCH_QUOTE_FAILURE,
  payload: error
});

export const fetchRandomQuote = () => {
  return async (dispatch) => {
    dispatch(fetchQuoteRequest());
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      if (!res.ok) {
        throw new Error("Network response was not OK");
      }
      const data = await res.json();
      // data has fields: { id, quote, author }
      dispatch(fetchQuoteSuccess({ text: data.quote, author: data.author }));
    } catch (err) {
      dispatch(fetchQuoteFailure("Failed to fetch quote"));
    }
  };
};
