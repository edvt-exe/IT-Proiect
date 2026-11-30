export const BASE = 'http://localhost:2005';

export async function api(path, method = 'GET', body = null) {
  const headers = {};
  const userId = localStorage.getItem('userId');
  if (userId) {
    headers.userid = userId;
  }

  let sendBody = null;
  if (body instanceof FormData) {
    sendBody = body;
  } else if (body) {
    headers['Content-Type'] = 'application/json';
    sendBody = JSON.stringify(body);
  }

  const res = await fetch(BASE + '/api' + path, { method, headers, body: sendBody });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'an error occurred');
  }
  return data;
}
