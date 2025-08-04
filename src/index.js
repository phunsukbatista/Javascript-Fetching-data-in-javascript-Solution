// Fetching data from an API and converting it to JSON with status code handling

fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    if (!response.ok) {  // Check if the response status is OK (status code 200)
      throw new Error('Network response was not ok');
    }
    return response.json();  // Convert the response to JSON if successful
  })
  .then(data => {
    console.log(data);  // Log the fetched JSON data
  })
  .catch(error => console.error('Error fetching data:', error));
