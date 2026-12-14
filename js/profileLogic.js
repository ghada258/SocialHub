

function getUserInfo(userId){
    axios.get(`${baseUrl}/users/${userId}`)
        .then(response => {
            const user = response.data.data;
            document.getElementById("profileName").textContent = user.name;

            document.getElementById("profileUsername").textContent =
                `@${user.username}`;

            document.getElementById("profileEmail").textContent = user.email;

            document.getElementById("profileImage").src =
                user.profile_image || "";

            document.getElementById("postsCount").textContent =
                user.posts_count;

            document.getElementById("commentsCount").textContent =
                user.comments_count;

                document.getElementById("postsTitle").textContent =
                `${user.username}'s Posts`;

            document.getElementById("userPostsCount").textContent =
                `(${user.posts_count})`;
        })
        .catch(error => {
            console.log(error);
            showAlert("Error loading user data", "danger");
        });
}

function getUserPosts(userId){

    axios.get(`${baseUrl}/users/${userId}/posts`)
        .then(response => {
              const posts = response.data.data;
            const token = localStorage.getItem("token");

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
                `;    });

              document.getElementById("UserPosts").insertAdjacentHTML("beforeend", content);



        })
        .catch(error => {
            console.error("Error fetching data:", error);
        })
}


getUserInfo(currentUser.id);
getUserPosts(currentUser.id)
