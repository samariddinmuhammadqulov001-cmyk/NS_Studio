function myFunction() {
  document.getElementById("demo").innerHTML = "Paragraph changed.";
}
// 1. Kursorni boshqarish
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    if (cursorDot && cursorOutline) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

// 2. Swiper Slayderni sozlash
document.addEventListener('DOMContentLoaded', function() {
    var swiper = new Swiper(".mySwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        loop: true,
        autoplay: { 
            delay: 2000,
            disableOnInteraction: false 
        },
        coverflowEffect: {
            rotate: 30,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: true,
        },
        pagination: { 
            el: ".swiper-pagination", 
            clickable: true 
        },
    });
});

// 3. Telegramga Buyurtma yuborish funksiyasi
function sendFullOrder() {
    // Inputlardan ma'lumotlarni olish
    const name = document.getElementById('full-name')?.value;
    const phone = document.getElementById('full-phone')?.value;
    const service = document.getElementById('service-type')?.value;
    const size = document.getElementById('size')?.value;
    const count = document.getElementById('count')?.value;
    const payment = document.getElementById('full-payment')?.value;
    const details = document.getElementById('details')?.value;

    if (!name || !phone) {
        alert("Iltimos, ism va telefon raqamingizni kiriting!");
        return;
    }

    const data = {
        name: name,
        phone: phone,
        service: service,
        size: size,
        count: count,
        payment: payment,
        details: details
    };

    fetch('/send_full_order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    .then(response => {
        if (response.ok) {
            alert("Rahmat! Buyurtmangiz qabul qilindi.");
            window.location.href = "https://t.me/+emodTLC0Q8EwNjky"; 
        } else {
            alert("Xatolik yuz berdi. Qaytadan urinib ko'ring.");
        }
    })
    .catch((error) => {
        console.error('Error:', error);
        alert("Server bilan aloqa bog'lanmadi.");
    });
}
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const serviceType = urlParams.get('type');
    
    const serviceSelect = document.getElementById('service-type');
    const priceDisplay = document.getElementById('price-output'); // Agar narx chiqadigan joy bo'lsa
    const serviceImg = document.getElementById('service-preview-img'); // Bo'lim rasmi uchun

    // Xizmat ma'lumotlari bazasi
    const services = {
        'vizitka': { name: 'Vizitka tayyorlash', price: 500, img: '/static/vizitka_images/v1.jpg' },
        'banner': { name: 'Banner bosish', price: 45000, img: '/static/banner_photo/b1.jpg' },
        'logo': { name: 'Logo dizayn', price: 200000, img: '/static/logo_images/l1.jpg' },
        'bukva': { name: '3D harflar', price: 15000, img: '/static/bukva_images/h1.jpg' }
    };

    if (serviceType && services[serviceType]) {
        // 1. Kalkulyatorda xizmatni tanlash
        if (serviceSelect) serviceSelect.value = services[serviceType].name;
        
        // 2. Mos rasm va ma'lumotlarni o'zgartirish
        if (serviceImg) serviceImg.src = services[serviceType].img;
        
        // 3. Narxni yangilash (agar funksiyangiz bo'lsa)
        console.log("Tanlangan xizmat narxi: " + services[serviceType].price);
    }
});
function bindSmoothScrollNav() {
    document.querySelectorAll('.nav-links a[href^="#"]').forEach((anchor) => {
        if (anchor.dataset.nsScrollBound === '1') return;
        anchor.dataset.nsScrollBound = '1';
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            e.preventDefault();
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

document.addEventListener('DOMContentLoaded', bindSmoothScrollNav);
window.addEventListener('ns:layout-ready', bindSmoothScrollNav);

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type');
    
    const serviceSelect = document.getElementById('service-type');

    if (type && serviceSelect) {
        // Tanlovni avtomatik o'zgartirish
        if (type === 'vizitka') serviceSelect.value = 'Vizitka tayyorlash';
        if (type === 'banner') serviceSelect.value = 'Banner bosish';
        if (type === 'logo') serviceSelect.value = 'Logo dizayn';
        if (type === 'bukva') serviceSelect.value = '3D harflar';
        
        // Agar sizda rasmlarni almashtirish funksiyasi bo'lsa, uni chaqiring
        if (typeof updateCalculator === "function") {
            updateCalculator(); 
        }
    }
});










