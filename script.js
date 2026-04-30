// حالت روشن/تاریک
document.getElementById("toggle-theme").onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
};

// حفظ حالت تاریک بین رفرش‌ها
window.onload = () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }

  // انیمیشن لودینگ
  setTimeout(() => {
    document.getElementById("loader").style.opacity = "0";
    setTimeout(() => {
      document.getElementById("loader").style.display = "none";
    }, 500);
  }, 1000);

  // اسکرول انیمیشنی برای اپیزودها
  const cards = document.querySelectorAll(".episode-card");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, {
    threshold: 0.2
  });

  cards.forEach(card => observer.observe(card));
};


// فرم اشتراک
document.getElementById("subscribe-form").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("subscribe-msg").classList.remove("hidden");
  this.reset();
});

// فرم تماس با ما
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("contact-msg").classList.remove("hidden");
  this.reset();
});


// ========== قابلیت جستجو ==========
function searchEpisodes() {
    const searchTerm = document.getElementById("search-input").value.trim().toLowerCase();
    const cards = document.querySelectorAll(".episode-card");
    const episodesContainer = document.querySelector(".episodes");
    
    // حذف پیام قبلی "پیدا نشد" اگه وجود داره
    const oldNoResult = document.querySelector(".no-result");
    if (oldNoResult) oldNoResult.remove();

    let hasResult = false;

    // اگر جستجو خالی بود، همه کارت‌ها رو نشون بده
    if (searchTerm === "") {
        cards.forEach(card => {
            card.style.display = "block";
        });
        return; // از تابع خارج شو (کاری نکن)
    }

    // در غیر این صورت، فیلتر کن
    cards.forEach(card => {
        const title = card.querySelector("p").innerText.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = "block";
            hasResult = true;
        } else {
            card.style.display = "none";
        }
    });

    // اگه چیزی پیدا نشد، پیام نشون بده
    if (!hasResult) {
        const noResultMsg = document.createElement("div");
        noResultMsg.className = "no-result";
        noResultMsg.innerText = "❌ نتیجه‌ای پیدا نشد. عبارت دیگری جستجو کن.";
        episodesContainer.appendChild(noResultMsg);
    }
}

// رویداد کلیک دکمه جستجو
document.getElementById("search-btn").addEventListener("click", searchEpisodes);

// جستجو با فشردن کلید Enter در داخل باکس جستجو
document.getElementById("search-input").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        searchEpisodes();
    }
});

// دکمه نمایش همه
document.getElementById("reset-search").addEventListener("click", function() {
    document.getElementById("search-input").value = ""; // خالی کردن باکس جستجو
    searchEpisodes(); // اجرای دوباره تابع جستجو (که الان خالی رو می‌بینه و همه رو نشون میده)
});