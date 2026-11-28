const SERVER_BASE_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:8081"
).replace(/\/+$/, "");

export { SERVER_BASE_URL };

/**
 * Fetch a JSON resource from the photo-sharing API.
 *
 * @param {string} url API path beginning with a slash.
 */
async function fetchModel(url) {
  const response = await fetch(`${SERVER_BASE_URL}${url}`);

  if (!response.ok) {
    let message;
    try {
      const body = await response.json();
      message = body.message;
    } catch (error) {
      message = undefined;
    }
    throw new Error(message || `Yêu cầu thất bại (${response.status}).`);
  }

  return response.json();
}

export default fetchModel;
