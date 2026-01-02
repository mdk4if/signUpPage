let form = document.querySelector("#signupForm")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let rePassword = document.querySelector("#repassword")

form.addEventListener("submit", (e) => {
  e.preventDefault()

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

  let isValid = true

  if (!emailRegex.test(email.value)) {
    alert("Please enter a valid email")
    isValid = false
  }
  if (!passwordRegex.test(password.value)) {
    alert("Password must have 8 chars, uppercase, lowercase & number")
    isValid = false
    // RE-PASSWORD MATCH CHECK
    if (password.value !== rePassword.value) {
      alert("Passwords do not match")
      isValid = false
    }

    // FINAL SUCCESS
    if (isValid) {
      alert("Account Created Successfully 🎉")
      form.reset()
    }
  }
})
