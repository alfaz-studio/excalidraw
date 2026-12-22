/**
 * Fetches a wasm binary shipped next to the subset chunk.
 *
 * Kept in its own module so that tests can read it from disk instead.
 */
export const fetchWasm = async (url: URL): Promise<ArrayBuffer> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch "${url.toString()}": ${response.status}`);
  }

  return response.arrayBuffer();
};
