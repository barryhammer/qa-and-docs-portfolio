// Users_Test_003 - Update user_001 with extra information

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var options = {
  'method': 'PUT',
  'url': `${BASE_URL}/v3/users/upsert`,
  'headers': {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    "users": [
      {
        "user_id": "user_001",
        "name": "Test User 001",
        "webpage_url": "https://example.com",
        "session_id": "ses_001",
        "description": "Updated information about user_id user_001",
        "nickname": "testuser01",
        "email": "testuser001@example.com",
        "phone": "15550100101",
        "language": "en",
        "birthdate": "1990-01-01",
        "date_created": "2024-04-21 22:30",
        "custom_fields": [
          { "hamburger_type": "Double burger" },
          { "patties": 2 },
          { "with_lettuce": false }
        ]
      }
    ],
    "callback_url": "https://callback.example.com",
    "callback_key_name": "key101"
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
