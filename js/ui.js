const htmlTags = {
  wrapper: document.querySelector("#menu-list"),
  inputs: document.querySelectorAll("input"),
  container: document.querySelector("#container"),
};

const renderUi = (param) => {
  const cartHtml = param
    .map((item) => {
      return `  <a href ="/detail.html?id=${item.id}"
        id="card"
        class="d-flex flex-column flex-md-row text-decoration-none text-dark"
      >
        <img
          src=${item.img}
          alt="item"
          class="img-fluid rounded shadow"
        />
        <div>
          <div class="d-flex justify-content-between m-3">
            <h5 class="fw-bold">${item.title}</h5>
            <p class="text-success">${(item.price * 60).toFixed(2)}</p>
          </div>
          <p class="lead">
           ${item.desc}
          </p>
        </div>
      </a>`;
    })
    .join("");
  htmlTags.wrapper.innerHTML = cartHtml;
};

const renderDetail = (param, outlet) => {
  outlet.innerHTML = `
    
    <div class="d-flex justify-content-between my-5">
        <a href="index.html">
          <img src="images/home (1).png" alt="home-logo" width="50px" />
        </a>
        <a href="#" class="text-decoration-none text-dark"
          >AnaSayfa/${param.category}/ ${param.title}
        </a>
      </div>

      <h1 class="text-center">${param.title}</h1>

      <img
        src="${param.img}"
        alt="item.logo"
        style="max-height: 400px; max-width: 85%"
        class="img-fluid object-fit-cover m-auto rounded shadow"
      />

      <h4 class="mt-3">Ürün Kategorisi :${param.category}</h4>

      <p>Ürün Fiyatı : <span class="text-success fw-bold">${(
        param.price * 60
      ).toFixed(2)}</span></p>

      <p class="lead my-3">
       ${param.desc}
      </p> 
    `;
};

export { htmlTags, renderUi, renderDetail };
