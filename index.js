// Timestamp Microservice

var express = require('express');
var cors = require('cors');

var app = express();

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// Return the current timestamp when no date is provided,
// or return the timestamp for the date in the URL.
app.get('/api/:date?', function (req, res) {
  var date;

  if (req.params.date === undefined) {
    date = new Date();
  } else if (/^\d+$/.test(req.params.date)) {
    // Numeric URL values are Unix timestamps in milliseconds.
    date = new Date(Number(req.params.date));
  } else {
    // Parse date strings such as 2015-12-25.
    date = new Date(req.params.date);
  }

  if (isNaN(date.getTime())) {
    return res.json({ error: 'Invalid Date' });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
