// Get HTML elements
const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const resultsDiv = document.getElementById("results");

// Listen for form submission
form.addEventListener("submit", function (event) {
  event.preventDefault(); // prevent page reload

  const word = input.value;
  fetchWord(word);
});

// Fetch word data from the dictionary API
function fetchWord(word) {
  fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      showResult(data);
    })
    .catch(function () {
      resultsDiv.innerHTML = "<p>Word not found.</p>";
    });
}

// Display the word, definition, and audio
function showResult(data) {
  const result = data[0];

  const word = result.word;
  const definition = result.meanings[0].definitions[0].definition;
  const audioSrc = result.phonetics[0].audio;

  let html = "<h2>" + word + "</h2>";
  html += "<p>" + definition + "</p>";

  if (audioSrc) {
    html += '<audio controls src="' + audioSrc + '"></audio>';
  }

  resultsDiv.innerHTML = html;
}
