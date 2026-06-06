
 var toggleButton = document.getElementById("settings-toggle");
 var sidebar = document.getElementById("settings-sidebar");
 var closeButton = document.getElementById("close-settings");
 
 function openSidebar() {
    sidebar.classList.remove("translate-x-full");
    toggleButton.style.right = "20rem";
  }

  function closeSidebar() {
    sidebar.classList.add("translate-x-full");
    toggleButton.style.right = "0";
  }

  toggleButton.addEventListener("click", openSidebar);
  closeButton.addEventListener("click", closeSidebar);


  
document.addEventListener('click', (event) => {
    if (!sidebar.contains(event.target) && event.target !== toggleButton && !toggleButton.contains(event.target)) {
        closeSidebar();
    }
});

var themeDots = document.querySelectorAll('.theme-dot');
var resetButton = document.getElementById('reset-theme');

var textColorMap = {
    'blue':   '#3b82f6',  
    'green':  '#10b981',  
    'pink':   '#ec4899',  
    'orange': '#f97316', 
    'red':    '#ef4444'   
};

themeDots.forEach(dot => { // ال themDots عشان الجافا ينزل ال Html ويجيب كل الداوىر اللي واخده الكلاس ده
    // dot دى لووب بتلف على الالوان واللي عليه الدور يبقى اسمه forEach
    dot.addEventListener('click', (event) => {
        var colorName = event.target.getAttribute('data-color');
        var targetColor = textColorMap[colorName];
        
        if (targetColor) {
            var headings = document.querySelectorAll('h1, h2, h3, h4, .main-title');
            headings.forEach(heading => {
                heading.style.color = targetColor;
            });
            var navLinks = document.querySelectorAll('nav a, .navbar a');
            navLinks.forEach(link => {
                if (link.classList.contains('active') || link.innerText === 'المشاريع') {
                    link.style.color = targetColor;
                }
            });
            var highlights = document.querySelectorAll('.highlight, border-accent');
            highlights.forEach(el => {
                el.style.borderColor = targetColor;
            });
        }
        themeDots.forEach(d => d.style.borderColor = 'transparent');
        event.target.style.borderColor = '#fff'; 
    });
});

const scrollTopBtn = document.getElementById('scroll-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.remove('opacity-0', 'invisible', 'pointer-events-none');
        scrollTopBtn.classList.add('opacity-100', 'visible');
    } else {
        scrollTopBtn.classList.remove('opacity-100', 'visible');
        scrollTopBtn.classList.add('opacity-0', 'invisible', 'pointer-events-none');
    }
});
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});