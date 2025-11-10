const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
function getAll() {
    fetch(`${BASE_URL}/articles`), {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    }
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error('Error fetching articles:', error);
    });
}