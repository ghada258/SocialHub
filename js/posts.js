let currentPage = 1;
let lastPage = 1;
let isLoading = false;
let deletedPostId = null;

// show posts
function getPosts() {

      if (isLoading || currentPage > lastPage) return;
      
        isLoading = true;

    document.getElementById("postsLoader").classList.remove("d-none");
    document.getElementById("infiniteLoader").classList.remove("d-none");
    axios.get(`${baseUrl}/posts?page=${currentPage}`)
        .then(response => {
            const posts = response.data.data;
            currentPage = response.data.meta.current_page + 1;
            lastPage = response.data.meta.last_page;
            const token = localStorage.getItem("token");
           const currentUser = JSON.parse(localStorage.getItem("user"));

            let content = "";

            posts.map(post => {
                const isMyPost = token && currentUser && post.author.id === currentUser.id;
                content += `
                    <div class="card shadow" style="cursor: pointer;" onclick="goToPostDetails(${post.id})" >

                        <div class="card-header d-flex justify-content-between align-items-center gap-2">
                        <div class="d-flex gap-2 align-items-center">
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

                          ${isMyPost ? `
                            <div>
                                <button type="button" onclick="event.stopPropagation(); editPost(${post.id})"" class="btn btn-outline-secondary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen-fill" viewBox="0 0 16 16">
                                        <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001"/>
                                        </svg>
                                    </button>

                                    <button type="button" onclick="event.stopPropagation(); deletePost(${post.id})" class="btn btn-outline-danger">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash-fill" viewBox="0 0 16 16">
                                        <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"/>
                                        </svg>
                                    </button>
                            </div>
                        ` : ""}

                        </div>

                        <div class="card-body d-flex flex-column gap-1">

                        ${typeof post.image === "string" && post.image.trim() !== "" ? `
                            <img
                                src="${post.image}"
                                onerror="this.remove()"
                                class="w-100 border mx-auto border-2 object-fit-cover"
                                style="height: 300px;"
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
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chat-left-dots" viewBox="0 0 16 16">
                                <path d="M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4.414A2 2 0 0 0 3 11.586l-2 2V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12.793a.5.5 0 0 0 .854.353l2.853-2.853A1 1 0 0 1 4.414 12H14a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z"/>
                                <path d="M5 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
                                </svg>
                              </span>  
                                <span>(${post.comments_count}) Comments</span>
                            </div>

                        </div>

                    </div>
                `;
            });

              document.getElementById("posts").insertAdjacentHTML("beforeend", content);


            console.log(posts);

        })
        .catch(error => {
            console.error("Error fetching data:", error);
        }).finally(() => {
            isLoading = false;
            document.getElementById("infiniteLoader").classList.add("d-none");
            document.getElementById("postsLoader").classList.add("d-none");

        });
}

getPosts();

window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY + window.innerHeight;

    const pageHeight = document.documentElement.scrollHeight;

    if (scrollPosition >= pageHeight - 100) {
        getPosts();
    }

});


// create post
function createPost() {
    const pTitle = document.getElementById("pTitle").value;
    const pBody = document.getElementById("pBody").value;

    const formData = new FormData();

    formData.append("title", pTitle);
    formData.append("body", pBody);

    if (!pBody.trim()) {
    showAlert("The post body is required!", "danger");
    return;
     }

    if (postImageInput.files.length > 0) {
        formData.append("image", postImageInput.files[0]);
    }

    const token = localStorage.getItem("token");

    axios.post(`${baseUrl}/posts`, formData, {
        headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
        }
    })
    .then(response => {
        showAlert("Your post has been created successfully!", "success");
    resetPostForm();

    currentPage = 1;
    lastPage = 1;
    isLoading = false;

    document.getElementById("posts").innerHTML = "";

    getPosts();
    })
    .catch(error => {
        console.log(error);

        showAlert(
            error.response?.data?.message || error.response?.data?.errors?.body?.[0] || error.message,
            "danger"
        );
    });
}

const postImageInput = document.getElementById("postImageInput");
const editImageInput = document.getElementById("editImageInput");

postImageInput.addEventListener("change", () => {
    changePhotoButton("postImageInput", "addPhotoBtn", "photoBtnText");
});

editImageInput.addEventListener("change", () => {
    changePhotoButton("editImageInput", "editAddPhotoBtn", "editPhotoBtnText");
});

// Change Photo Button Style
function changePhotoButton(inputId, buttonId, textId) {

    const imageInput = document.getElementById(inputId);
    const addPhotoBtn = document.getElementById(buttonId);
    const photoBtnText = document.getElementById(textId);

    if (imageInput.files.length > 0) {

        addPhotoBtn.classList.remove("btn-outline-secondary");
        addPhotoBtn.classList.add("btn-success");

        photoBtnText.textContent = "Photo Added ✓";

    } else {

        addPhotoBtn.classList.remove("btn-success");
        addPhotoBtn.classList.add("btn-outline-secondary");

        photoBtnText.textContent = "Add Photo";
    }
}

// Reset Post Form
function resetPostForm() {

    document.getElementById("pTitle").value = "";
    document.getElementById("pBody").value = "";

    postImageInput.value = "";

    changePhotoButton("postImageInput", "addPhotoBtn", "photoBtnText");
}

function goToPostDetails(postId){
   window.location.href = `postDetails.html?id=${postId}`;
}

let editedPostId = null;

function editPost(postId) {
    

    editedPostId = postId;

    axios.get(`${baseUrl}/posts/${postId}`)
        .then(response => {

            const post = response.data.data;

            document.getElementById("editTitle").value = post.title || "";
            document.getElementById("editBody").value = post.body || "";

            const editModal = new bootstrap.Modal(
                document.getElementById("editPostModal")
            );

            editModal.show();

        })
        .catch(error => {
            console.log(error);
            showAlert("Error loading post data", "danger");
        });
}


function updatePost() {

    const pTitle = document.getElementById("editTitle").value;
    const pBody = document.getElementById("editBody").value;
    const imageInput = document.getElementById("editImageInput");

    if (!pBody.trim()) {
        showAlert("The post body is required!", "danger");
        return;
    }

    const formData = new FormData();

    formData.append("title", pTitle);
    formData.append("body", pBody);
    formData.append("_method", "put");

    if (imageInput.files.length > 0) {
        formData.append("image", imageInput.files[0]);
    }

    axios.post(`${baseUrl}/posts/${editedPostId}`, formData, {
        headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
        }
    })
    .then(response => {

        showAlert("Post updated successfully!", "success");

        const modalElement = document.getElementById("editPostModal");
        bootstrap.Modal.getInstance(modalElement).hide();
        editedPostId = null;
        currentPage = 1;
        lastPage = 1;

        document.getElementById("posts").innerHTML = "";

        getPosts();

    })
    .catch(error => {

        console.log(error);

        showAlert(
            error.response?.data?.message || error.message,
            "danger"
        );

    });
}


function deletePost(postId) {

    deletedPostId = postId;

    const deleteModal = new bootstrap.Modal(
        document.getElementById("deletePostModal")
    );

    deleteModal.show();
}

function confirmDelete() {

    axios.delete(`${baseUrl}/posts/${deletedPostId}`, {
        headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
        }
    })
    .then(response => {

        showAlert("Post deleted successfully!", "success");

        // Close Modal
        const modalElement = document.getElementById("deletePostModal");
        bootstrap.Modal.getInstance(modalElement).hide();

        // Remove deleted post
        deletedPostId = null;

        currentPage = 1;
        lastPage = 1;

        document.getElementById("posts").innerHTML = "";

        getPosts();

    })
    .catch(error => {

        console.log(error);

        showAlert(
            error.response?.data?.message || "Failed to delete post",
            "danger"
        );

    });
}






