const searchBox = document.getElementById("searchBox");
const items = document.querySelectorAll("#itemList li");
const noResults = document.getElementById("noResults");

searchBox.addEventListener("keyup", function () {
  let searchText = searchBox.value.toLowerCase();
  let matchFound = false;

  items.forEach(function (item) {
    let text = item.textContent.toLowerCase();

    if (text.includes(searchText)) {
      item.classList.remove("hidden");
      matchFound = true;
    } else {
      item.classList.add("hidden");
    }
  });

  if (!matchFound) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
});