 const btn = document.getElementById("learnMoreBtn");
  const extraContent = document.getElementById("extra-content");

  btn.addEventListener("click", () => {
    extraContent.classList.toggle("hidden");
    btn.textContent = extraContent.classList.contains("hidden")
      ? "Learn More"
      : "Show Less";
  });
   // Scroll animation
  const sections = document.querySelectorAll(".featured-section");

  const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
  };

  const appearOnScroll = new IntersectionObserver(function (
    entries,
    observer
  ) {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  appearOptions);

  sections.forEach((sec) => {
    appearOnScroll.observe(sec);
  });

  // Toggle details visibility
  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const details = btn.nextElementSibling;
      details.classList.toggle("hidden");

      btn.textContent = details.classList.contains("hidden")
        ? "View Details"
        : "Hide Details";
    });
  });
