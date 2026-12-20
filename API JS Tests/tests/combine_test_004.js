//Combine_Test_004 - Create Audio API with blank content_id (expects 400)

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var options = {
  'method': 'POST',
  'url': `${BASE_URL}/v3/content/audio`,
  'headers': {
    'x-api-key': API_KEY,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    "content_id": "",
    "user_id": "user_001",
    "title": "Test title",
    "media_url": "https://cdn.example.com/media/sample-audio.mp3"
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
