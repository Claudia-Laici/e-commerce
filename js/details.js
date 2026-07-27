const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTYyNzAyYzg5ZGIxZTAwMTU1ZGEzMzMiLCJpYXQiOjE3ODQ4MzYxNDAsImV4cCI6MTc4NjA0NTc0MH0.C83BPhWPTLeFKv78_XK81O121Yx6yDh_uFLS6r92FEk"

const params = new URLSearchParams(window.location.search)
const id = params.get("id")



const getProduct = async () => {
  try {
    const response = await fetch(
      "https://striveschool-api.herokuapp.com/api/product/" + id, 
      {
        headers: {
          "Authorization": `Bearer ${TOKEN}`
        }
      }
    )
    
    const product = await response.json()
    renderProductDetails(product)

  } catch (e) {
    console.error(e)
  }
}

getProduct()

const renderProductDetails = (product) => {
  const container = document.getElementById("productDetailContainer")

  const imgCol = document.createElement("div")
  imgCol.classList.add("col-12", "col-md-6")

  const img = document.createElement("img")
  img.src = product.imageUrl
  img.alt = product.name
  img.classList.add("product-detail-image", "img-fluid", "rounded")

  imgCol.appendChild(img)

  const infoCol = document.createElement("div")
  infoCol.classList.add("col-12", "col-md-6", "d-flex", "flex-column")

  const title = document.createElement("h2")
  title.classList.add("mb-3")
  title.textContent = product.name

  const description = document.createElement("p")
  description.classList.add("text-secondary")
  description.textContent = product.description

  const price = document.createElement("p")
  price.classList.add("fs-4", "fw-bold", "mt-3")
  price.textContent = `${product.price} €`

  const backLink = document.createElement("a")
  backLink.classList.add("btn", "btn-outline-dark", "mt-auto")
  backLink.textContent = "← Torna al catalogo"
  backLink.href = "index.html"

  const brand = document.createElement("p")
  brand.classList.add("text-secondary")
  brand.textContent = `Brand: ${product.brand}`

  infoCol.append(title, description, brand, price, backLink)

  container.append(imgCol, infoCol)
}




