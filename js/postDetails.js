
const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get("id");

function getPostDetails() {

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

            let content = `
                    <div class="card shadow" style="cursor: pointer;"  >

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
        })
}

getPostDetails()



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
