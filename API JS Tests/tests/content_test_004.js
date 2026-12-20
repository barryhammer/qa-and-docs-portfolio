//Content_Test_004 - Delete Update Content_Test_001

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var options = {
  'method': 'DELETE',
  'url': `${BASE_URL}/v3/content/text`,
  'headers': {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    "text": "text to analyze",
    "content_id": "content_test_001",
    "custom_fields": [
      { "animal_type": "Persian cat" },
      { "age": 3 },
      { "is_adopted": true },
      { "adoption_date": "2015-11-25" }
    ]
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
