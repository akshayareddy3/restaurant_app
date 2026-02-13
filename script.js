let totalAmount = 0
let cart = []
let currentRole = ""

function showRegister(){
    loginPage.style.display="none"
    registerPage.style.display="block"
}

function showLogin(){
    registerPage.style.display="none"
    loginPage.style.display="block"
}

function register(){
    const users = JSON.parse(localStorage.getItem("users")) || []
    users.push({
        username: regUser.value,
        password: regPass.value,
        role: regRole.value
    })
    localStorage.setItem("users", JSON.stringify(users))
    alert("Registered!")
    showLogin()
}

function login(){
    const users = JSON.parse(localStorage.getItem("users")) || []
    const user = users.find(u =>
        u.username===loginUser.value &&
        u.password===loginPass.value
    )

    if(!user){
        alert("Invalid login")
        return
    }

    currentRole = user.role
    loginPage.style.display="none"
    registerPage.style.display="none"
    app.style.display="block"

    if(currentRole==="employee"){
        showOrdersForEmployee()
    }
}

function logout(){
    location.reload()
}

function addItem(name, price){
    if(currentRole==="employee") return

    cart.push({name,price})
    const div = document.createElement("div")
    div.className="cart-item"
    div.innerText = `${name} ₹${price}`
    cartItems.appendChild(div)

    totalAmount += price
    total.innerText = totalAmount
}

function placeOrder(){
    if(cart.length===0){
        alert("Cart empty")
        return
    }

    const orders = JSON.parse(localStorage.getItem("orders")) || []
    orders.push({items:cart, total:totalAmount})
    localStorage.setItem("orders",JSON.stringify(orders))

    alert("Order placed!")
    cartItems.innerHTML=""
    cart=[]
    totalAmount=0
    total.innerText=0
}

function showOrdersForEmployee(){
    menu.style.display="none"
    orderBtn.style.display="none"
    totalBox.style.display="none"
    panelTitle.innerText="📋 Orders"

    const orders = JSON.parse(localStorage.getItem("orders")) || []

    if(orders.length===0){
        cartItems.innerHTML="No orders yet"
        return
    }

    cartItems.innerHTML=""
    orders.forEach((o,i)=>{
        const div=document.createElement("div")
        div.innerHTML = `
            <b>Order ${i+1}</b><br>
            Items: ${o.items.map(x=>x.name).join(", ")}
            <br>Total: ₹${o.total}<hr>
        `
        cartItems.appendChild(div)
    })
}
