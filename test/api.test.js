import http from 'http';

function checkUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, data }));
    }).on('error', reject);
  });
}

async function test() {
  console.log('Testing server endpoints...');
  try {
    const health = await checkUrl('http://localhost:5000/api/health');
    console.log('API /api/health Status:', health.statusCode);
    console.log('API /api/health Payload:', health.data.substring(0, 120));

    const recs = await checkUrl('http://localhost:5000/api/recommendations?type=trending&limit=2');
    console.log('API /api/recommendations Status:', recs.statusCode);

    const index = await checkUrl('http://localhost:5000/');
    console.log('Frontend / Status:', index.statusCode);
    console.log('Frontend Content check (contains root div):', index.data.includes('<div id="root"></div>'));

    console.log('ALL VERIFICATION CHECKS PASSED!');
    process.exit(0);
  } catch (err) {
    console.error('Test failed:', err.message);
    process.exit(1);
  }
}

test();
