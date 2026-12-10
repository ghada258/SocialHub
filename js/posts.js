let currentPage = 1;
let lastPage = 1;
let isLoading = false;

// show posts
function getPosts() {

      if (isLoading || currentPage > lastPage) return;
      
        isLoading = true;

    axios.get(`${baseUrl}/posts?page=${currentPage}`)
        .then(response => {
            const posts = response.data.data;
            currentPage = response.data.meta.current_page + 1;
            lastPage = response.data.meta.last_page;

            let content = "";

            posts.map(post => {
                content += `
                    <div class="card shadow" style="cursor: pointer;" onclick="goToPostDetails(${post.id})" >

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
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen" viewBox="0 0 16 16">
                                    <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z"/>
                                    </svg></span>  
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

postImageInput.addEventListener("change", changePhotoButton);

// Change Photo Button Style
function changePhotoButton() {
    const addPhotoBtn = document.getElementById("addPhotoBtn");
    const photoBtnText = document.getElementById("photoBtnText");

    if (postImageInput.files.length > 0) {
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

    changePhotoButton();
}

function goToPostDetails(postId){
   window.location.href = `postDetails.html?id=${postId}`;
}






