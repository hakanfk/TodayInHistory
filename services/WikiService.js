const BASE = 'https://en.wikipedia.org/api/rest_v1/feed/onthisday/events';

export async function fetchEventsForDate(month, day) {
  try {
    const url = `${BASE}/${month}/${day}`;
    console.log('Fetching:', url);

    const res = await fetch(url, {
      method: 'GET',
      headers: {
        // Wikipedia requires a User-Agent header for API access
        'User-Agent': 'MyHistoryApp/1.0 (contact: your-email@example.com) React-Native-App',
        'Accept': 'application/json',
      },
    });

    if (!res.ok) {
      // Log the 403 or other status codes clearly
      console.error(`Wikipedia API error: ${res.status}`);
      return [];
    }

    const json = await res.json();

    return (json.events || []).map(e => ({
      id: e.pages?.[0]?.pageid ? String(e.pages[0].pageid) : `${e.year}-${Math.random()}`,
      year: e.year,
      text: e.text,
      category: inferCategory(e.text),
      wikipediaUrl: e.pages?.[0]?.content_urls?.mobile?.page ?? null,
      thumbnail: e.pages?.[0]?.thumbnail?.source ?? null,
    }));
  } catch (error) {
    console.error('WikiService Fetch Error:', error);
    return [];
  }
}
function inferCategory(text) {
  const t = text.toLowerCase();
  if (/war|battle|treaty|military|politics|president|king|queen/.test(t)) return 'War & Politics';
  if (/born|died|artist|writer|poet|musician|actor/.test(t)) return 'People';
  if (/olymp|championship|world cup|sport|baseball|football|soccer/.test(t)) return 'Sports';
  if (/launch|discover|invent|science|nasa|space|planet|medicine/.test(t)) return 'Science';
  return 'History';
}