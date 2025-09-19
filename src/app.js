const input = document.querySelector("#bookmarkInput");
const addBtn = document.querySelector("#addBookmarkBtn");
const listRef = document.querySelector("#bookmarkList");

let urlList = [];

const render = function () {
    listRef.innerHTML = urlList.map(
        (url, index) => `<li>
  <a target="_blank" href="${url}">${url}</a>
  <div class="divbtn">
  <button type="button" data-index="${index}" class="delete">Видалити</button>
  <button type="button" data-index="${index}"class="edit">Редагувати</button>
  </div>
</li>`
    ).join("");
};

addBtn.addEventListener("click", () => {
    const url = input.value.trim();
    if (url) {
        urlList.push(url);
        input.value = "";
        render()
        
    }
});

listRef.addEventListener("click", (event) => {
    // console.log(event.target.nodeName);
    const index = event.target.dataset.index;
    if (event.target.nodeName !== "BUTTON") {
        return;
    }
    if (event.target.classList.contains("edit")) {
        const newUrl = prompt("Редагуйте посилання!", urlList[index]);
        if (newUrl) {
            urlList[index] = newUrl;
            render();
        }
    }
        if (event.target.classList.contains("delete")) {
            urlList.splice(index, 1);
            render();
        }
});