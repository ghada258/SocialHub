
// register
function PostHubRegister() {
    let name = document.getElementById("RName_input").value;
    let user = document.getElementById("Ruser_input").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("Rpassword_input").value;
    let imageFile = document.getElementById("imageProfile").files[0];

    const formData = new FormData();

    formData.append("name", name);
    formData.append("username", user);
    formData.append("email", email);
    formData.append("password", password);
      if (imageFile) {
        formData.append("image", imageFile);
    }

    axios.post(`${baseUrl}/register`, formData, {
        headers: {
            "Accept": "application/json"
        }
    })
    .then(response => {
        console.log(response.data);

        const modalElement = document.getElementById("register_Modal");
        const modal = bootstrap.Modal.getInstance(modalElement);

        modal.hide();

        showAlert("Your account has been created successfully!", "success");
    })
    .catch(error => {
        console.log(error);

        const message = error.response?.data?.message || error.message;

        showAlert(message, "danger");
    });
}

// login
function PostHubLogin(){
    let user = document.getElementById("user_input").value;
    let password = document.getElementById("password_input").value;

    axios.post(`${baseUrl}/login`, { 
            "username" : user,
            "password" : password
        })
        .then(response => {
            console.log(response.data);
           localStorage.setItem("token",response.data.token);
           localStorage.setItem("user",JSON.stringify(response.data.user));
               window.location.reload();
              const modalElement = document.getElementById("login_Modal");
              const modal = bootstrap.Modal.getInstance(modalElement);
                           

              modal.hide();
              showUserData()
              showLogoutButton();
              showPostCreation();
               // Refresh posts after login
                currentPage = 1;
                lastPage = 1;
                isLoading = false;

                document.getElementById("posts").innerHTML = "";
                getPosts();

                showAlert("You have logged in successfully!", "success");
             
            })
        .catch(error => {
            console.log(error);
            showAlert( error.response.data.message, "danger");
        });

   
}

function showUserData() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
        document.getElementById("userData").innerHTML = `
           
            <img
                src="${user.profile_image || ''}"
                onerror="this.onerror=null; this.src='https://i.pinimg.com/1200x/87/cb/51/87cb5105534eb59bda373a9bee12b26a.jpg'"
                class="rounded-circle"
                width="40"
                height="40"
                alt="Profile image"
            />

             <span class="fw-semibold">${user.name}</span>
        `;
    }
}


// logout
function confirmLogout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    location.reload();
}

// logout button
function showLogoutButton() {
    const token = localStorage.getItem("token");
   const user = localStorage.getItem("user");

    if(token && user){
    document.getElementById("account_login").innerHTML = `
        <button type="button" class="btn btn-danger"
            data-bs-toggle="modal"
            data-bs-target="#staticBackdrop">
            Logout
        </button>

        <div class="modal fade" id="staticBackdrop"
            tabindex="-1"
            aria-hidden="true">

            <div class="modal-dialog">
                <div class="modal-content">

                    <div class="modal-header">
                        <h5 class="modal-title">Confirm Logout</h5>
                        <button type="button" class="btn-close"
                            data-bs-dismiss="modal">
                        </button>
                    </div>

                    <div class="modal-body">
                        Are you sure you want to log out?
                    
                    </div>

                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary"
                            data-bs-dismiss="modal">
                            Cancel
                        </button>

                        <button type="button" class="btn btn-danger"
                            onclick="confirmLogout()">
                            Yes, Log Out
                        </button>
                    </div>

                </div>
            </div>
        </div>
    `;

    }

}

showLogoutButton();

// show posts for authenticated user
function showPostCreation() {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));
    const postCreation = document.getElementById("postCreation");
      if (!postCreation) return;
    if (token && user) {
        postCreation.classList.remove("d-none");
    } else {
        postCreation.classList.add("d-none");
    }
}

showPostCreation();
showUserData()
