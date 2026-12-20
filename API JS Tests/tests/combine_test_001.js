//Combine_Test_001 - Create Image API with new user_id and new content_id

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var options = {
  'method': 'POST',
  'url': `${BASE_URL}/v3/content/image`,
  'headers': {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    "content_id": "combine_test_001",
    "media_url": "https://en.wikipedia.org/wiki/Blue#/media/File:Copper_sulfate.jpg",
    "webpage_url": "https://en.wikipedia.org/wiki/Blue",
    "title": "blue title",
    "description": "blue",
    "date_created": "2020-11-23 22:30",
    "views_count": 0,
    "comments_count": 0,
    "user_id": "user_combine_001",
    "contained_in": [
      {
        "collection_id": "channel1",
        "collection_type": "channel"
      }
    ]
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
