const button = document.querySelector(".show-modal");
const ovelay = document.querySelector(".overlay");
const modal = document.querySelector(".modal");
const closebtn = document.querySelector(".close-modal");

button.addEventListener("click", function () {
  modal.classList.remove("hidden");
  ovelay.classList.remove("hidden");
});

const closet = function () {
  modal.classList.add("hidden");
  ovelay.classList.add("hidden");
};

closebtn.addEventListener("click", closet);

ovelay.addEventListener("click", closet);
