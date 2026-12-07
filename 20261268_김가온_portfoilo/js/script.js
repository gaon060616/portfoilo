

const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

hamburgerBtn.addEventListener('click', function() {
    menu.classList.toggle('active');
});



const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        
        tabButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

       
        tabContents.forEach(function(content) {
            content.classList.remove("active");
        });

       
        button.classList.add("active");

      
        const target = button.dataset.tab;

        document.getElementById(target + "-content").classList.add("active");

    });

});
