function showThanks(message) {
        document.getElementById("survey-box").innerHTML =
            `<div class="thank-message">${message}</div>`;
    }
//hien thi trang iphone
function loadPage(page) {
            fetch(page)
                .then(res => res.text())
                .then(data => {
                    document.getElementById("content-area").innerHTML = data;
                })
                .catch(err => console.error(err));
        }