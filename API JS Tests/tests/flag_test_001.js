// Flag Test 001 - Flag one of the user entities.

var request = require('request');
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const API_KEY = process.env.API_KEY || 'demo-api-key';

var options = {
  'method': 'POST',
  'url': `${BASE_URL}/v3/flags`,
  'headers': {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    "flag_id": "flag101",
    "flagger_id": "user_001",
    "flagged_user_id": "user_105",
    "flagging_reasoning": "this is offensive",
    "flagged_at": "2023-01-15 20:31",
    "violation": "abusive_or_harmful.hate_speech",
    "custom_violation": "captions issue"
  })
};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.statusCode, response.body);
});
