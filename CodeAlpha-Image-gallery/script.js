const imageGallery = document.querySelector("#image-gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");
const rightArrow = document.querySelector("#lightbox .right");
const leftArrow = document.querySelector("#lightbox .left");
const filterButtons = document.querySelectorAll(".category-item");

let arr = [
  // 🐾 Animals
  {
    Image: "/CodeAlpha-Image-gallery/Images/Animals/animal3.jpg",
    name: "Animal 3",
    category: "animals",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/Animals/animal2.jpg",
    name: "Animal 2",
    category: "animals",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/Animals/animal1.jpg",
    name: "Animal 1",
    category: "animals",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/Animals/turtle.jpg",
    name: "Turtle",
    category: "animals",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/Animals/wolf.jpg",
    name: "Wolf",
    category: "animals",
  },

  // 🏛 Architecture
  {
    Image: "/CodeAlpha-Image-gallery/Images/architecture/Axel Towers.jpg",
    name: "Axel Towers",
    category: "architecture",
  },
  {
    Image:
      "/CodeAlpha-Image-gallery/Images/architecture/Rennes architecture.jpg",
    name: "Rennes Architecture",
    category: "architecture",
  },
  {
    Image:
      "/CodeAlpha-Image-gallery/Images/architecture/Rock and Roll Hall of Fame.jpg",
    name: "Rock & Roll Hall of Fame",
    category: "architecture",
  },
  {
    Image:
      "/CodeAlpha-Image-gallery/Images/architecture/textures wallpaper.jpg",
    name: "Textures Wallpaper",
    category: "architecture",
  },
  {
    Image:
      "/CodeAlpha-Image-gallery/Images/architecture/White apartment building.jpg",
    name: "White Apartment Building",
    category: "architecture",
  },

  // 🌿 Nature
  {
    Image: "/CodeAlpha-Image-gallery/Images/nature/nature1.jpg",
    name: "Nature 1",
    category: "nature",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/nature/nature2.jpg",
    name: "Nature 2",
    category: "nature",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/nature/nature3.jpg",
    name: "Nature 3",
    category: "nature",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/nature/nature4.jpg",
    name: "Nature 4",
    category: "nature",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/nature/nature5.jpg",
    name: "Nature 5",
    category: "nature",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/nature/nature6.jpg",
    name: "Nature 6",
    category: "nature",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/nature/nature7.jpg",
    name: "Nature 7",
    category: "nature",
  },

  // 🍔 Food
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/Avocado and Egg Toast.jpg",
    name: "Avocado Toast",
    category: "food",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/cake.jpg",
    name: "Cake",
    category: "food",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/eggs and food.jpg",
    name: "Eggs & Food",
    category: "food",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/kawab food.jpg",
    name: "Kebab Food",
    category: "food",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/meal with salmon.jpg",
    name: "Salmon Meal",
    category: "food",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/meat.jpg",
    name: "Meat",
    category: "food",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/pizza.jpg",
    name: "Pizza",
    category: "food",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/salad vegan.jpg",
    name: "Vegan Salad",
    category: "food",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/food/vagetables.jpg",
    name: "Vegetables",
    category: "food",
  },

  // ✈️ Travel
  {
    Image: "/CodeAlpha-Image-gallery/Images/travel/baloons.jpg",
    name: "Balloons",
    category: "travel",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/travel/boat.jpg",
    name: "Boat",
    category: "travel",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/travel/buildings.jpg",
    name: "Buildings",
    category: "travel",
  },
  {
    Image: "/CodeAlpha-Image-gallery/Images/travel/mountains.jpg",
    name: "Mountains",
    category: "travel",
  },
];

const cardSizes = ["tall", "medium", "small"];

let currList = arr;
let currIndex = 0;

function renderGallery(list) {
  imageGallery.innerHTML = "";

  list.forEach((item, index) => {
    const card = document.createElement("div");

    let cardClass = cardSizes[index % cardSizes.length];

    card.classList.add("card", cardClass);

    let img = document.createElement("img");
    img.src = item.Image;
    img.alt = item.name;

    img.addEventListener("click", () => {
      currIndex = index;
      lightboxImg.src = currList[currIndex].Image;
      lightbox.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
      imageGallery.src = img.src;
      lightbox.classList.remove("active");
    });

    card.appendChild(img);
    imageGallery.appendChild(card);
  });
}

renderGallery(currList);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    console.log(category);

    currList =
      category === "all"
        ? arr
        : arr.filter((item) => item.category === category);
    currIndex = 0;

    if (category === "all") {
      filterButtons.forEach((button) => button.classList.remove("filter"));
      btn.classList.add("filter");
    } else {
      filterButtons.forEach((button) => {
        if (button.dataset.category === category) {
          button.classList.add("filter");
        } else {
          button.classList.remove("filter");
        }
      });
    }

    renderGallery(currList);
  });
});

rightArrow.addEventListener("click", () => {
  currIndex = (currIndex + 1) % currList.length;
  lightboxImg.src = currList[currIndex].Image;
});
leftArrow.addEventListener("click", () => {
  currIndex = (currIndex - 1 + currList.length) % currList.length;
  lightboxImg.src = currList[currIndex].Image;
});
