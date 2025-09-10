
    document.getElementById("contactForm").addEventListener("submit", function(event) {
      event.preventDefault();
      let isValid = true;
      document.querySelectorAll(".error").forEach(el => el.textContent = "");

      let name = document.getElementById("name").value.trim();
      if (name === "" || !/^[a-zA-Z ]+$/.test(name)) {
        document.getElementById("nameError").textContent = "Please enter a valid name.";
        isValid = false;
      }

      let phone = document.getElementById("phone").value.trim();
      if (!/^\d{10}$/.test(phone)) {
        document.getElementById("phoneError").textContent = "Phone must be 10 digits.";
        isValid = false;
      }

      let email = document.getElementById("email").value.trim();
      let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "Enter a valid email.";
        isValid = false;
      }

      let gender = document.getElementById("gender").value;
      if (gender === "") {
        document.getElementById("genderError").textContent = "Please select your gender.";
        isValid = false;
      }

      let message = document.getElementById("message").value.trim();
      if (message.length < 5) {
        document.getElementById("messageError").textContent = "Message must be at least 5 characters.";
        isValid = false;
      }

      if (isValid) {
        alert("Form submitted successfully!");
      }
    });

    const todoInput = document.getElementById("todoInput");
    const addTodoBtn = document.getElementById("addTodo");
    const todoList = document.getElementById("todoList");

    addTodoBtn.addEventListener("click", function() {
      const task = todoInput.value.trim();
      if (task === "") return;

      const li = document.createElement("li");
      li.textContent = task;
      li.addEventListener("click", function() {
        li.classList.toggle("completed");
      });

      const delBtn = document.createElement("button");
      delBtn.textContent = "X";
      delBtn.classList.add("delete-btn");
      delBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        li.remove();
      });

      li.appendChild(delBtn);
      todoList.appendChild(li);

      todoInput.value = "";
    });
