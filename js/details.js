import { getData } from "./api.js";
import { htmlTags, renderDetail } from "./ui.js";

const itemQuery = window.location.search;

const selectedId = new URLSearchParams(itemQuery);
const itemId = +selectedId.get("id"); // + işareti burada string olarak gelen sayıyı numbera çevirdi

document.addEventListener("DOMContentLoaded", async () => {
  const data = await getData();
  const clickedItem = data.find((item) => item.id === itemId);

  renderDetail(clickedItem, htmlTags.container);
});
