function showThanks(message) {
  document.getElementById(
    "survey-box"
  ).innerHTML = `<div class="thank-message">${message}</div>`;
}
//hien thi trang iphone
/*function loadPage(page) {
            fetch(page)
                .then(res => res.text())
                .then(data => {
                    document.getElementById("content-area").innerHTML = data;
                })
                .catch(err => console.error(err));
        }
*/
//khi chuyen trang se hien mau hien thi trang do
document.addEventListener("DOMContentLoaded", () => {
  // Lấy đường dẫn hiện tại của trang (ví dụ: "Mac.html")
  const currentPath = window.location.pathname.split("/").pop(); 
  
  // Lấy tất cả các thẻ <a> trong menu
  const links = document.querySelectorAll(".menu a");

  // Duyệt qua từng link trong menu
  links.forEach(link => {
    const linkPath = link.getAttribute("href"); // lấy giá trị href (vd: "Mac.html")
    
    // Nếu href trùng với đường dẫn hiện tại => gắn class "active"
    if (linkPath === currentPath) {
      link.classList.add("active");
    }
  });
});
