// Users_Test_007 - Create list of 51 users (exceeds limit of 50, expects 400)

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var users = Array.from({ length: 51 }, (_, i) => ({ "user_id": `user_${201 + i}` }));

var options = {
  'method': 'POST',
  'url': `${BASE_URL}/v3/users/upsert`,
  'headers': {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    "users": users,
    "callback_url": "https://callback.example.com",
    "callback_key_name": "key101"
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
