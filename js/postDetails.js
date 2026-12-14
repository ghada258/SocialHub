
const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get("id");
let editedPostId = null;

function getPostDetails() {
        document.getElementById("postsLoader").classList.remove("d-none");

    axios.get(`${baseUrl}/posts/${postId}`)
        .then(response => {
            const post = response.data.data;
            const comments =post.comments;
            let commentsContent = "";
            comments.map(comment => {
                
                    commentsContent += `
                        <div class="d-flex align-items-start gap-2 mb-3">

                            <img
                                src="${typeof comment.author.profile_image === "string" ? comment.author.profile_image : ""}"
                                onerror="this.onerror=null; this.src='https://i.pinimg.com/1200x/87/cb/51/87cb5105534eb59bda373a9bee12b26a.jpg'"
                                class="rounded-circle"
                                width="40"
                                height="40"
                            />

                            <div class="bg-light rounded p-2 flex-grow-1">

                                <h6 class="mb-1">
                                    ${comment.author.name}
                                </h6>

                                <p class="mb-0">
                                    ${comment.body}
                                </p>

                            </div>
                        
                        </div>
                    `;
                });
          const isMyPost = token && currentUser && post.author.id === currentUser.id;
            let content = `
                    <div class="card shadow" style="cursor: pointer;"  >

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
                                <button type="button" onclick="event.stopPropagation(); editPost(${post.id})" class="btn btn-outline-secondary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen-fill" viewBox="0 0 16 16">
                                        <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001"/>
                                        </svg>
                                    </button>

                                    <button type="button" onclick="deletePost(${post.id})" class="btn btn-outline-danger">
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
                                 class="w-100 d-block border border-2"
                                 style="height: 450px; object-fit: cover;"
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
                         <div  class="card-footer bg-white">

                            ${commentsContent}

                            <div class="my-4" id="commentDiv">
                            <div class="input-group" >
                                <input
                                    type="text"
                                    id="commentInput"
                                    class="form-control"
                                    placeholder="Write a comment..."
                                />

                                <button
                                    class="btn btn-primary"
                                    onclick="addComment(${post.id})"
                                >
                                    Add Comment
                                </button>
                            </div>
                        </div>
                        </div>
                        
                    </div>

                    
                `;

              document.getElementById("postDetails").insertAdjacentHTML("beforeend", content);

                if (!user) {
                    document.getElementById("commentDiv").style.display = "none";
                } else {
                    document.getElementById("commentDiv").style.display = "block";
                }
        })
        .catch(error => {
            console.error("Error fetching data:", error);
        }).finally(() => {
            document.getElementById("postsLoader").classList.add("d-none");

        });
}

getPostDetails();



function addComment(postId){
    const commentInput = document.getElementById("commentInput");
    const commentBody = commentInput.value.trim();

     if (commentBody === "") {
         showAlert( "Please write a comment first", "danger");
        return;
    }
  
    let url = `${baseUrl}/posts/${postId}/comments`
     axios.post(url,{
         body: commentBody
    },
    {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    }
    ).then(response =>{
          console.log("Comment added successfully", response.data);
          commentInput.value = "";
          document.getElementById("postDetails").innerHTML = "";
          showAlert("You have added comment successfully!", "success");
          getPostDetails();
    }

    ).catch(error => {
           showAlert( error.response.data.message, "danger");
    })
}


const editImageInput = document.getElementById("editImageInput");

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


function goToPostDetails(postId){
   window.location.href = `postDetails.html?id=${postId}`;
}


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
         document.activeElement.blur();
        bootstrap.Modal.getInstance(modalElement).hide();
        editedPostId = null;
       

     document.getElementById("postDetails").innerHTML = "";

        getPostDetails();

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

        const modalElement = document.getElementById("deletePostModal");
        bootstrap.Modal.getInstance(modalElement).hide();
        deletedPostId = null;
        // Clear current post
        document.getElementById("postDetails").innerHTML = "";

        // Return to home page
        window.location.href = "home.html";

    })
    .catch(error => {

        console.log(error);

        showAlert(
            error.response?.data?.message || "Failed to delete post",
            "danger"
        );

    });
}
