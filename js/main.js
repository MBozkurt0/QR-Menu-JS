import { getData } from "./api.js";
import { htmlTags, renderUi } from "./ui.js";

// renderUi(await getData());

document.addEventListener("DOMContentLoaded", async () => {
  const data = await getData();
  renderUi(data);

  htmlTags.inputs.forEach((input) => {
    input.addEventListener("change", () => {
      const selectedCategory = input.id;
      if (selectedCategory === "all") {
        renderUi(data);
      } else {
        const filtredMenu = data.filter(
          (item) => item.category == selectedCategory
        );

        renderUi(filtredMenu);
      }
    });
  });
});
