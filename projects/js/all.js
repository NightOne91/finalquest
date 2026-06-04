document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-cardbox");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      projectCards.forEach((card) => {
        const categories = card.dataset.category.split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);

        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const openButtons = document.querySelectorAll(".project-modal-open");
  const modals = document.querySelectorAll(".project-modal");
  const closeButtons = document.querySelectorAll("[data-modal-close]");

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modals.forEach((modal) => {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
    });

    document.body.classList.remove("modal-open");
  }

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.dataset.modal);
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // 1. 抓取所有需要滾動動畫的卡片
  const animatedCards = document.querySelectorAll('.scroll-animate');

  // 2. 設定觀察器的條件
  const observerOptions = {
    root: null,       // 以瀏覽器視窗（viewport）作為觀察範圍
    threshold: 0.15,  // 💡 當卡片有 15% 進入螢幕畫面時，就觸發動畫
    rootMargin: "0px"
  };

  // 3. 建立觀察器
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      // 如果目標物件進入畫面了
      if (entry.isIntersecting) {
        // 💡 幫卡片加上 .active 類別，觸發 CSS 的滑入動畫
        entry.target.classList.add('active');
        
        // 如果你希望「滑過去就定位，之後往上滾動也不要重複播動畫」，就把下面這行解除註解：
        // observer.unobserve(entry.target); 
      } else {
        // 如果希望往上滾動離開畫面後，卡片會縮回去重複播放動畫，就保留這行：
        entry.target.classList.remove('active');
      }
    });
  }, observerOptions);

  // 4. 開始監聽每一張卡片
  animatedCards.forEach(card => observer.observe(card));
});