fetch('result.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        document.getElementById('output').textContent = JSON.stringify(data, null, 2);
    })
    .catch(error => {
        document.getElementById('output').textContent = 'Error fetching result: ' + error;
    });
