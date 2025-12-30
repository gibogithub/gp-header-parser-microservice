// /app/api/whoami/route.js
export async function GET(request) {
  const headers = request.headers;
  
  // Get IP address from headers
  const forwardedFor = headers.get('x-forwarded-for');
  const realIp = headers.get('x-real-ip');
  const ip = forwardedFor ? forwardedFor.split(',')[0] : realIp || '127.0.0.1';
  
  // Get accept-language header
  const language = headers.get('accept-language') || 'en-US,en;q=0.5';
  
  // Get user-agent header
  const software = headers.get('user-agent') || 'Mozilla/5.0 (compatible; unknown)';
  
  // Construct response matching freeCodeCamp format
  const response = {
    ipaddress: ip,
    language: language,
    software: software
  };
  
  return new Response(JSON.stringify(response), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}