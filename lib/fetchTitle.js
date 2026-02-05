
export async function fetchTitle(url) {
  try {
    const res = await fetch(url);
    const text = await res.text();
    const match = text.match(/<title>([^<]*)<\/title>/i);
    if (match && match[1]) {
      return match[1].trim();
    }
    return new URL(url).hostname;
  } catch (error) {
    console.error('Error fetching title:', error);
    return url;
  }
}
