const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTYyNzAyYzg5ZGIxZTAwMTU1ZGEzMzMiLCJpYXQiOjE3ODQ4MzYxNDAsImV4cCI6MTc4NjA0NTc0MH0.C83BPhWPTLeFKv78_XK81O121Yx6yDh_uFLS6r92FEk"
const params = new URLSearchParams(window.location.search)
const id = params.get("id")
const productRow = document.getElementById("productRow")
const name = document.getElementById("name")
const description = document.getElementById("description")
const imageUrl = document.getElementById("imageUrl")
const brand = document.getElementById("brand")
const price = document.getElementById("price")
const btnCreate = document.getElementById("btnCreate")
const btnEdit = document.getElementById("btnEdit")

const getProducts = async () => {
  try {
    const response = await fetch(
      "https://striveschool-api.herokuapp.com/api/product/",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      },
    )

    const products = await response.json()

    showTableProducts(products)
  } catch (e) {
    console.error(e)
  }
}

getProducts()

// funzione creazione HTML
const showTableProducts = (products) => {
  productRow.innerHTML = ""
  const productCards = document.getElementById("productCards")
  productCards.innerHTML = ""

  const productRows = products.map((product) => createProductRow(product))
  productRow.append(...productRows)

  const cards = products.map((product) => createProductCard(product))
  productCards.append(...cards)
}

// funzione creazione riga tabella
const createProductRow = ({ name, brand, imageUrl, price, _id }) => {
  const tr = document.createElement("tr")

  const tdName = document.createElement("td")
  tdName.innerText = name

  const tdBrand = document.createElement("td")
  tdBrand.innerText = brand
  tdBrand.classList.add("w-25")

  const tdImage = document.createElement("td")

  const image = document.createElement("img")
  image.src = imageUrl
  image.alt = name
  image.classList.add("backoffice-product-image")

  tdImage.appendChild(image)

  const tdPrice = document.createElement("td")
  tdPrice.innerText = `${price} €`
  tdPrice.classList.add("w-25")

  const tdActions = document.createElement("td")

  const iconsWrapper = document.createElement("div")
  iconsWrapper.classList.add("d-flex", "gap-2")

  const editIconBtn = document.createElement("button")
  editIconBtn.type = "button"
  editIconBtn.classList.add("btn", "btn-sm", "btn-outline-dark")
  editIconBtn.innerHTML = `<i class="bi bi-pencil-square"></i>`

  editIconBtn.addEventListener("click", () => {
    window.location.href = `backoffice.html?id=${_id}`
  })

  const deleteIconBtn = document.createElement("button")
  deleteIconBtn.type = "button"
  deleteIconBtn.classList.add("btn", "btn-sm", "btn-outline-danger")
  deleteIconBtn.innerHTML = `<i class="bi bi-trash3"></i>`

  deleteIconBtn.addEventListener("click", () => {
    const confirmDelete = confirm(
      "Sei sicuro di voler eliminare questo prodotto?",
    )

    if (confirmDelete) {
      deleteProduct(_id)
    }
  })

  iconsWrapper.append(editIconBtn, deleteIconBtn)

  tdActions.appendChild(iconsWrapper)

  tr.append(tdName, tdBrand, tdPrice, tdImage, tdActions)

  return tr
}

// gestisco la tabella da mobile come card
const createProductCard = ({ name, brand, imageUrl, price, _id }) => {
  const card = document.createElement("div")
  card.classList.add("card", "mb-3", "mt-4")

  const cardBody = document.createElement("div")
  cardBody.classList.add("card-body", "d-flex", "align-items-center", "gap-3")

  const image = document.createElement("img")
  image.src = imageUrl
  image.alt = name
  image.classList.add("product-card-image")

  const info = document.createElement("div")
  info.classList.add("flex-grow-1")
  info.innerHTML = `<strong>${name}</strong><br>
                     <span class="text-secondary">${brand}</span><br>
                     <span>${price} €</span>`

  const actions = document.createElement("div")
  actions.classList.add("d-flex", "flex-column", "gap-2")

  const editBtn = document.createElement("button")
  editBtn.type = "button"
  editBtn.classList.add("btn", "btn-sm", "btn-outline-dark")
  editBtn.innerHTML = `<i class="bi bi-pencil-square"></i>`
  editBtn.addEventListener("click", () => {
    window.location.href = `backoffice.html?id=${_id}`
  })

  const deleteBtn = document.createElement("button")
  deleteBtn.type = "button"
  deleteBtn.classList.add("btn", "btn-sm", "btn-outline-danger")
  deleteBtn.innerHTML = `<i class="bi bi-trash3"></i>`
  deleteBtn.addEventListener("click", () => {
    const confirmDelete = confirm(
      "Sei sicuro di voler eliminare questo prodotto?",
    )
    if (confirmDelete) deleteProduct(_id)
  })

  actions.append(editBtn, deleteBtn)
  cardBody.append(image, info, actions)
  card.appendChild(cardBody)

  return card
}

const getFormData = () => {
  return {
    name: name.value.trim(),
    description: description.value.trim(),
    brand: brand.value.trim(),
    imageUrl: imageUrl.value.trim(),
    price: Number(price.value),
  }
}

// controllo se i campi sono compilati prima di inviare la richiesta
const validateForm = () => {
  if (
    !name.value.trim() ||
    !description.value.trim() ||
    !brand.value.trim() ||
    !imageUrl.value.trim() ||
    !price.value
  ) {
    alert("Compila tutti i campi")
    return false
  }

  if (Number(price.value) <= 0) {
    alert("Il prezzo deve essere maggiore di 0")
    return false
  }

  return true
}

// creare un nuovo prodotto
btnCreate.addEventListener("click", (e) => {
  e.preventDefault()

  if (!validateForm()) {
    return
  }

  const payload = getFormData()

  createProduct(payload)
})

const showToast = (message, type = "success") => {
  const toastContainer = document.getElementById("toastContainer")

  const toast = document.createElement("div")
  toast.classList.add("toast", "align-items-center", "text-white", "border-0")
  toast.classList.add(type === "success" ? "bg-success" : "bg-danger")
  toast.setAttribute("role", "alert")
  toast.setAttribute("aria-live", "assertive")
  toast.setAttribute("aria-atomic", "true")

  const flexWrapper = document.createElement("div")
  flexWrapper.classList.add("d-flex")

  const body = document.createElement("div")
  body.classList.add("toast-body")
  body.textContent = message

  const closeBtn = document.createElement("button")
  closeBtn.type = "button"
  closeBtn.classList.add("btn-close", "btn-close-white", "me-2", "m-auto")
  closeBtn.setAttribute("data-bs-dismiss", "toast")
  closeBtn.setAttribute("aria-label", "Close")

  flexWrapper.append(body, closeBtn)
  toast.appendChild(flexWrapper)
  toastContainer.appendChild(toast)

  const bsToast = new bootstrap.Toast(toast, { delay: 3000 })
  bsToast.show()

  toast.addEventListener("hidden.bs.toast", () => toast.remove())
}

const createProduct = async (product) => {
  try {
    const response = await fetch(
      "https://striveschool-api.herokuapp.com/api/product/",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      },
    )

    if (response.ok) {
      showToast("Prodotto creato con successo!")
      setTimeout(() => {
        window.location.href = "backoffice.html"
      }, 1500)
    } else {
      showToast("Errore nella creazione del prodotto", "danger")
    }
  } catch (e) {
    console.error(e)
    showToast("Errore di connessione", "danger")
  } finally {
    getProducts()
  }
}

// prendo un singolo prodotto per modificarlo o eliminarlo
const getSingleProduct = async (id) => {
  try {
    const response = await fetch(
      `https://striveschool-api.herokuapp.com/api/product/${id}`,
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      },
    )

    const product = await response.json()

    fillForm(product)
  } catch (e) {
    console.error(e)
  }
}

if (id) {
  btnCreate.classList.add("d-none")
  btnEdit.classList.remove("d-none")

  getSingleProduct(id)
}

// riempire il form
const fillForm = (product) => {
  name.value = product.name
  description.value = product.description
  imageUrl.value = product.imageUrl
  brand.value = product.brand
  price.value = product.price
}

// modificare un prodotto
const updateProduct = async (id, product) => {
  try {
    const response = await fetch(
      `https://striveschool-api.herokuapp.com/api/product/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      },
    )

    if (response.ok) {
      showToast("Prodotto modificato con successo!")
      setTimeout(() => {
        window.location.href = "backoffice.html"
      }, 1500)
    } else {
      showToast("Errore nella modifica del prodotto", "danger")
    }
  } catch (e) {
    console.error(e)
    showToast("Errore di connessione", "danger")
  }
}

btnEdit.addEventListener("click", (e) => {
  e.preventDefault()

  if (!validateForm()) {
    return
  }

  const payload = getFormData()

  updateProduct(id, payload)
})

// eliminare un prodotto
const deleteProduct = async (id) => {
  try {
    const response = await fetch(
      `https://striveschool-api.herokuapp.com/api/product/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      },
    )

    if (response.ok) {
      showToast("Prodotto eliminato con successo!")
      setTimeout(() => {
        window.location.href = "backoffice.html"
      }, 1500)
    } else {
      showToast("Errore nell'eliminazione del prodotto", "danger")
    }
  } catch (e) {
    console.error(e)
    showToast("Errore di connessione", "danger")
  } finally {
    getProducts()
  }
}
