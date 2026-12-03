
const baseUrl = "https://tarmeezacademy.com/api/v1";


function getPosts() {
    axios.get(`${baseUrl}/posts`)
        .then(response => {

            const posts = response.data.data;

            let content = "";

            posts.map(post => {

                content += `
                    <div class="card shadow">

                        <div class="card-header d-flex align-items-center gap-2">
                        <img
                            src="${post.author.profile_image || ''}"
                            onerror="this.onerror=null; this.src='https://i.pinimg.com/1200x/87/cb/51/87cb5105534eb59bda373a9bee12b26a.jpg'"
                            class="rounded-circle"
                            width="40"
                            height="40"
                            alt="Profile image"
                        />

                            <div class="d-flex flex-column">
                                <span class="fw-bold">${post.author.name}</span>
                                <span class="small text-secondary">
                                    ${post.created_at}
                                </span>
                            </div>

                        </div>

                        <div class="card-body d-flex flex-column gap-1">

                           ${post.image ? `
                                            <img
                                                src="${typeof post.image === "string" ? post.image : "https://i.pinimg.com/736x/a8/17/34/a8173490d832000f6549f5df8162973f.jpg"}"
                                                onerror="this.onerror=null; this.src='https://i.pinimg.com/736x/a8/17/34/a8173490d832000f6549f5df8162973f.jpg';"
                                                class="w-100 border mx-auto border-2 object-fit-cover"
                                                style="height: 250px;"
                                                alt="Post image"
                                            />
                                        ` : ""}

                            <div>
                                <h5 class="card-title">
                                    ${post.title || ""}
                                </h5>

                                <p class="card-text">
                                    ${post.body || ""}
                                </p>

                                <hr class="border-secondary opacity-25">
                            </div>

                            <div>
                              <span>
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen" viewBox="0 0 16 16">
                                    <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z"/>
                                    </svg></span>  
                                <span>(${post.comments_count}) Comments</span>
                            </div>

                        </div>

                    </div>
                `;
            });

            document.getElementById("posts").innerHTML = content;

            console.log(posts);

        })
        .catch(error => {
            console.error("Error fetching data:", error);
        });
}

getPosts();

function successfulLogin(){
     const alertMessage = document.getElementById("successAlert");
                alertMessage.classList.remove("d-none");
                setTimeout(() => {
                    alertMessage.classList.add("d-none");
                }, 3000);
}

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
              const modalElement = document.getElementById("login_Modal");
              const modal = bootstrap.Modal.getInstance(modalElement);
 
              modal.hide();
              showLogoutButton();
             successfulLogin();
             
            })
        .catch(error => {
            console.log(error);
        });

   
}

function confirmLogout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    location.reload();
}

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


