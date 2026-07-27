const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTYyNzAyYzg5ZGIxZTAwMTU1ZGEzMzMiLCJpYXQiOjE3ODQ4MzYxNDAsImV4cCI6MTc4NjA0NTc0MH0.C83BPhWPTLeFKv78_XK81O121Yx6yDh_uFLS6r92FEk"
const productsContainer = document.getElementById("productsContainer")
const searchInput = document.querySelector('input[type="search"]')
let allProducts = []

const getProducts = async () => {
  try {
    const response = await fetch(
      "https://striveschool-api.herokuapp.com/api/product",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    )

    const products = await response.json()

    allProducts = products

    renderProducts(products)

  } catch (e) {
    console.error(e)
  }
}


const renderProducts = (products) => {
   productsContainer.innerHTML = ""

  products.forEach((product) => {
    const card = createCard(product)
  productsContainer.appendChild(card)
  })
}

const createCard = (product) => {

  const col = document.createElement("div")
  col.classList.add("col-12", "col-md-6", "col-lg-3", "mt-5", "mb-5")

  const card = document.createElement("div")
  card.classList.add("card", "h-100", "d-flex", "flex-column")

  const img = document.createElement("img")
  img.src = product.imageUrl
  img.classList.add("card-img-top")
  img.alt = product.name

  const cardBody = document.createElement("div")
  cardBody.classList.add("card-body", "d-flex", "flex-column")

  const title = document.createElement("h5")
  title.classList.add("card-title")
  title.textContent = product.name

  const text = document.createElement("p")
  text.classList.add("card-text", "description-clamp", "flex-grow-1")
  text.textContent = product.description


  const footer = document.createElement("div")
  footer.classList.add("d-flex", "justify-content-between", "align-items-center", "mt-5")

  const price = document.createElement("p")
  price.classList.add("text-secondary", "mb-0") 
  price.textContent = `${product.price} €`

  const detailsLink = document.createElement("a")
  detailsLink.classList.add("btn", "btn-dark")
  detailsLink.textContent = "Dettagli"
  detailsLink.href = `details.html?id=${product._id}`

  footer.append(price, detailsLink)

  card.append(img, cardBody)
  cardBody.append(title, text, footer)
  col.appendChild(card)

  return col
}

getProducts()

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase().trim()

  const filteredProducts = allProducts.filter((product) =>
    product.brand.toLowerCase().includes(searchValue)
  )

  renderProducts(filteredProducts)
})






