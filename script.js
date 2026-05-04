const filterButtons = document.querySelectorAll(".story");
const posts = document.querySelectorAll(".post-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    posts.forEach((post) => {
      const shouldShow = filter === "all" || post.dataset.category === filter;
      post.hidden = !shouldShow;
    });
  });
});
