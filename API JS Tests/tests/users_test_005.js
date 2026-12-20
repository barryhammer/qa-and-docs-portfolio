// Users_Test_005 - Create list of users, one without user_id (expects 207 partial_success)

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var options = {
  'method': 'POST',
  'url': `${BASE_URL}/v3/users/upsert`,
  'headers': {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    "users": [
      { "user_id": "user_002" },
      { "user_id": "user_003" },
      { "user_id": "" }
    ],
    "callback_url": "https://callback.example.com",
    "callback_key_name": "key101"
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
