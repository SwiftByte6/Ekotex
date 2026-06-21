// Test Sanity connection
const { createClient } = require('next-sanity');

const client = createClient({
  projectId: 'hb9qzdr9',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
});

async function testConnection() {
  try {
    console.log('Testing Sanity connection...');
    const result = await client.fetch('*[_type == "post"][0...5]');
    console.log('✅ Connection successful!');
    console.log(`Found ${result.length} posts`);
    console.log('Sample data:', result[0] || 'No posts yet');
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();
