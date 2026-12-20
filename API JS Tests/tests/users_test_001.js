// Users_Test_001 - Create a new user with minimal information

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
      {
        "user_id": "user_001",
        "name": "Test User 001"
      }
    ]
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
