const params = new URLSearchParams(window.location.search);

// Display the submitted information
document.getElementById("displayEmail").value =
    params.get("email") || "";

document.getElementById("displaySubject").value =
    params.get("subject") || "";

document.getElementById("displayMessage").value =
    params.get("message") || "";

