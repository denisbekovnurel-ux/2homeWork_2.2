const URL = 'http://localhost:3001/reviews';

async function request(options) {
  const response = await fetch(URL, options);
  if (!response.ok) throw new Error(response.status);
  return response.json();
}

export const getReviews = () => request();

export const addReview = (review) =>
  request({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review),
  });
