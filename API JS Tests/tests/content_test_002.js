//Content_Test_002 - Create Text API - Synchronous with 2,000 character string

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var options = {
  'method': 'POST',
  'url': `${BASE_URL}/sync/v3/content/text`,
  'headers': {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam congue purus id ipsum sodales, in pulvinar ex ornare. Praesent nec venenatis nisl, in pharetra nulla. ".repeat(12).slice(0, 2000),
    "content_id": "content_test_002"
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
