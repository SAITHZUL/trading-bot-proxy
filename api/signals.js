export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') return res.status(200).end();
  
  try {
    const apiKey = req.query.key;
    if (!apiKey) {
      return res.status(400).json({ error: 'API key required' });
    }
    
    console.log('Fetching Token Metrics data...');
    
    const response = await fetch('https://api.tokenmetrics.com/v2/trader-grades?limit=20', {
      headers: { 'x-api-key': apiKey }
    });
    
    if (!response.ok) {
      return res.status(response.status).json({ 
        error: `API returned ${response.status}` 
      });
    }
    
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
