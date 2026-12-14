
var express = require('express');
var cors = require('cors');

var app = express();

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// Function to handle dates
function getTimestamp(dateParam, res) {
  var date;

  // Empty date means current time
  if (dateParam === undefined || dateParam === '') {
    date = new Date();
  } else if (/^\d+$/.test(dateParam)) {
    date = new Date(Number(dateParam));
  } else {
    date = new Date(dateParam);
  }

  // Check invalid date
  if (isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  // Return Unix timestamp and UTC date
  return res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
}

// Handle empty date parameter
app.get('/api', function (req, res) {
  getTimestamp(undefined, res);
});

// Handle date parameter
app.get('/api/:date', function (req, res) {
  getTimestamp(req.params.date, res);
});

// Start server
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
