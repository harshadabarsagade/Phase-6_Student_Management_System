const feedbackForm = document.getElementById("feedbackform");

feedbackForm.addEventListener("submit", async(event) =>{
    event.preventDefault();


    const name = document.getElementById("name").value;
    const rating = document.getElementById("rating").value;
    const comment = document.getElementById("comment").value;

    const response = await fetch("http://localhost:5001/feedback", {
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },

        body: JSON.stringify({
            name: name,
            rating: Number(rating),
            comments: comment
        })

    })

    const data = await response.json();
    console.log(data)



})