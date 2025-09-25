function updateUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("https://jsonplaceholder.typicode.com/users/1", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
        .then(res => res.json())
        .then(data => alert("Updated: " + JSON.stringify(data)))
        .catch(err => alert("Error: " + err));
}

function deleteUser() {
    fetch("https://jsonplaceholder.typicode.com/users/1", {
        method: "DELETE"
    })
        .then(res => {
            if (res.ok) {
                alert("User deleted successfully!");
            } else {
                alert("Delete failed!");
            }
        })
        .catch(err => alert("Error: " + err));
}
