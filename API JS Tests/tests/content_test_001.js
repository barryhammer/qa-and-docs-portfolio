//Content_Test_001 - Create Text API - Asynchronous with 10,000 character string

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var options = {
  'method': 'POST',
  'url': `${BASE_URL}/v3/content/text`,
  'headers': {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce sed tortor eget massa ultrices tempor. Proin eu massa suscipit, accumsan nisl id, venenatis mauris. Aliquam erat volutpat. ".repeat(54).slice(0, 10000),
    "content_id": "content_test_001"
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
