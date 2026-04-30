import { company } from "../../module.js";

export function adminPostList() {
    return /*html*/`
        <header class="bg-dark text-white py-4 border-bottom border-danger border-5">
            <div class="container-fluid px-lg-5 d-flex justify-content-between align-items-center">
                <div>
                    <h1><img src="${company.logo}" alt="${company.name}" style="width:50px"></h1>
                </div>

                <div class="d-flex gap-3 align-items-center">
                    <div class="bg-white text-dark px-3 py-2 shadow-sm text-center">
                        <span class="x-small fw-black text-uppercase d-block text-muted">Pending</span>
                        <span class="h4 fw-black mb-0" id="pendingCount">0</span>
                    </div>

                    <div class="bg-white text-dark px-3 py-2 shadow-sm text-center">
                        <span class="x-small fw-black text-uppercase d-block text-muted">Flagged</span>
                        <span class="h4 fw-black mb-0 text-danger" id="flaggedCount">0</span>
                    </div>

                    <button id="createPostBtn" class="btn btn-danger rounded-0 fw-bold text-uppercase px-4">
                        + New Post
                    </button>
                </div>
            </div>
        </header>
        <nav class="position-sticky top-0 bg-white p-2 border-bottom shadow-sm z-10">
             <div class="container text-capitalize">
                <a href="/admin/category" class="text-decoration-none">category</a>
             </div>
        </nav>

        <main class="container-fluid px-lg-5 py-5 bg-light min-vh-100">

            <!-- SEARCH + BULK -->
            <div class="row g-3 mb-4 align-items-center">
                <div class="col-md-4">
                    <div class="input-group border shadow-sm">
                        <span class="input-group-text bg-white border-0">
                            <i class="bi bi-search"></i>
                        </span>
                        <input id="searchInput" type="text"
                            class="form-control border-0 py-2 shadow-none"
                            placeholder="Search by headline or author...">
                    </div>
                </div>

                <div class="col-md-8">
                    <div class="d-flex gap-2 justify-content-md-end">
                        <select id="bulkAction" class="form-select rounded-0 w-auto small fw-bold text-uppercase">
                            <option value="">Bulk Actions</option>
                            <option value="approve">Approve</option>
                            <option value="reject">Reject</option>
                            <option value="delete">Delete</option>
                        </select>

                        <button id="applyBulk" class="btn btn-dark rounded-0 fw-bold text-uppercase px-4">
                            Apply
                        </button>
                    </div>
                </div>
            </div>

            <!-- TABLE -->
            <div class="card border-0 shadow-sm rounded-0">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">

                        <thead class="table-dark small text-uppercase">
                            <tr>
                                <th class="ps-4" style="width:40px;">
                                    <input id="selectAll" type="checkbox" class="form-check-input">
                                </th>
                                <th>Headline & Category</th>
                                <th>Author</th>
                                <th>Submitted</th>
                                <th>Status</th>
                                <th class="text-end pe-4">Action</th>
                            </tr>
                        </thead>

                        <!-- 🔥 DYNAMIC CONTENT GOES HERE -->
                        <tbody id="postTableBody" class="bg-white">
                            <tr>
                                <td colspan="6" class="text-center py-5 text-muted">
                                    No posts loaded
                                </td>
                            </tr>
                        </tbody>

                    </table>
                </div>

                <!-- PAGINATION -->
                <div class="card-footer bg-white border-top-0 py-3">
                    <div class="d-flex justify-content-between align-items-center">

                        <span id="paginationInfo"
                              class="x-small fw-bold text-muted text-uppercase">
                            Showing 0 results
                        </span>

                        <nav>
                            <ul id="pagination" class="pagination pagination-sm m-0"></ul>
                        </nav>

                    </div>
                </div>
            </div>
        </main>

        <!-- MODAL (CREATE / EDIT POST) -->
        <div class="modal fade" id="postModal" tabindex="-1">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content rounded-0">

                    <div class="modal-header">
                        <h5 class="modal-title fw-bold">Create Post</h5>
                        <button class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body">
                        <form id="postForm">
                            <input type="hidden" id="postId">

                            <div class="mb-3">
                                <label class="fw-bold small">Title</label>
                                <input type="text" id="postTitle" class="form-control">
                            </div>

                            <div class="mb-3">
                                <label class="fw-bold small">Category</label>
                                <input type="text" id="postCategory" class="form-control">
                            </div>

                            <div class="mb-3">
                                <label class="fw-bold small">Content</label>
                                <textarea id="postContent" rows="5" class="form-control"></textarea>
                            </div>
                        </form>
                    </div>

                    <div class="modal-footer">
                        <button class="btn btn-light rounded-0" data-bs-dismiss="modal">Cancel</button>
                        <button id="savePostBtn" class="btn btn-dark rounded-0">Save</button>
                    </div>

                </div>
            </div>
        </div>

        <style>
            .x-small { font-size: 0.65rem; }
            .fw-black { font-weight: 900; }

            .table-hover tbody tr:hover {
                background-color: #fff9e6;
                transition: 0.2s;
            }

            .badge {
                letter-spacing: 0.5px;
            }
        </style>
    `;
}



export function adminPostListFunction(){

    let currentPage = 1;
    let currentSearch = "";

    const tbody = document.getElementById("postTableBody");
    const pagination = document.getElementById("pagination");
    const paginationInfo = document.getElementById("paginationInfo");

    const pendingCount = document.getElementById("pendingCount");
    const flaggedCount = document.getElementById("flaggedCount");

    const searchInput = document.getElementById("searchInput");
    const selectAll = document.getElementById("selectAll");

    const bulkAction = document.getElementById("bulkAction");
    const applyBulk = document.getElementById("applyBulk");

    const createBtn = document.getElementById("createPostBtn");

    const modal = new bootstrap.Modal(document.getElementById("postModal"));

    /* =========================
       API HELPER
    ========================== */
    async function api(action, payload = {}) {
        const res = await fetch(company.server, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action, ...payload })
        });
        return res.json();
    }

    /* =========================
       LOAD POSTS
    ========================== */
    async function loadPosts(page = 1, search = "") {
        currentPage = page;
        currentSearch = search;

        tbody.innerHTML = `
            <tr><td colspan="6" class="text-center py-5">Loading...</td></tr>
        `;

        try {
            const data = await api('admin_get_posts', { page, search });

            renderPosts(data.posts || []);
            renderPagination(data.totalPages || 1, page);
            updateStats(data.stats || {});

        } catch (err) {
            tbody.innerHTML = `
                <tr><td colspan="6" class="text-danger text-center py-5">
                    Failed to load posts
                </td></tr>
            `;
        }
    }

    /* =========================
       RENDER POSTS
    ========================== */
    function renderPosts(posts) {

        if (!posts.length) {
            tbody.innerHTML = `
                <tr><td colspan="6" class="text-center py-5 text-muted">
                    No posts found
                </td></tr>
            `;
            return;
        }

        tbody.innerHTML = "";

        posts.forEach(post => {
            tbody.innerHTML += `
                <tr data-id="${post.id}">
                    <td class="ps-4">
                        <input type="checkbox" class="form-check-input select-post">
                    </td>

                    <td>
                        <div class="fw-bold">${post.title}</div>
                        <span class="badge bg-secondary">${post.category}</span>
                    </td>

                    <td>${post.author}</td>

                    <td class="small text-muted">${post.created_at}</td>

                    <td>
                        <span class="badge bg-${getStatusColor(post.status)}">
                            ${post.status.toUpperCase()}
                        </span>
                    </td>

                    <td class="text-end">
                        <div class="btn-group">
                           <button class="btn btn-success btn-sm approve-btn">✔</button>
                            <button class="btn btn-danger btn-sm reject-btn">✖</button>
                            <button class="btn btn-dark btn-sm edit-btn">✎</button>
                            <button class="btn btn-danger btn-sm delete-btn">🗑</button>
                        </div>
                    </td>
                </tr>
            `;
        });

        paginationInfo.innerText = `Page ${currentPage}`;
    }

    function getStatusColor(status) {
        if (status === "pending") return "warning text-dark";
        if (status === "approved") return "success";
        if (status === "rejected") return "danger";
        return "secondary";
    }

    /* =========================
       PAGINATION
    ========================== */
    function renderPagination(totalPages, currentPage) {
        pagination.innerHTML = "";

        for (let i = 1; i <= totalPages; i++) {
            pagination.innerHTML += `
                <li class="page-item ${i === currentPage ? "active" : ""}">
                    <a class="page-link" href="#" data-page="${i}">${i}</a>
                </li>
            `;
        }
    }

    /* =========================
       STATS
    ========================== */
    function updateStats(stats){
        pendingCount.innerText = stats.pending || 0;
        flaggedCount.innerText = stats.flagged || 0;
    }

    /* =========================
       EVENTS
    ========================== */

    // Pagination
    document.addEventListener("click", (e) => {
        if (e.target.dataset.page) {
            e.preventDefault();
            loadPosts(e.target.dataset.page, currentSearch);
        }
    });

    // Search
    searchInput.addEventListener("input", (e) => {
        loadPosts(1, e.target.value);
    });

    // Select all
    selectAll.addEventListener("change", () => {
        document.querySelectorAll(".select-post").forEach(cb => {
            cb.checked = selectAll.checked;
        });
    });

    // Row actions
   
    document.addEventListener("click", async (e) => {

    const row = e.target.closest("tr");
    if (!row) return;

    const id = row.dataset.id;

    if (e.target.classList.contains("approve-btn")) {
        await api('admin_approve_post', { id });
        loadPosts(currentPage, currentSearch);
    }

    if (e.target.classList.contains("reject-btn")) {
        await api('admin_reject_post', { id });
        loadPosts(currentPage, currentSearch);
    }

    if (e.target.classList.contains("delete-btn")) {
        if (!confirm("Delete this post?")) return;

        await api('admin_delete_post', { id });
        row.remove();
    }

    if (e.target.classList.contains("edit-btn")) {
        window.location.href = `/admin/create?id=${id}`; // ✅ redirect
    }
});
    /* =========================
       BULK ACTION
    ========================== */
    // applyBulk.addEventListener("click", async () => {

    //     const actionType = bulkAction.value;

    //     const ids = [...document.querySelectorAll(".select-post:checked")]
    //         .map(cb => cb.closest("tr").dataset.id);

    //     if (!actionType || ids.length === 0) return;

    //     await api('admin_bulk_action', { actionType, ids });

    //     loadPosts(currentPage, currentSearch);
    // });


    applyBulk.addEventListener("click", async () => {

    const actionType = bulkAction.value;

    const ids = [...document.querySelectorAll(".select-post:checked")]
        .map(cb => cb.closest("tr").dataset.id);

    if (!actionType) return alert("Select an action");
    if (ids.length === 0) return alert("No posts selected");

    const res = await api('admin_bulk_action', { actionType, ids });

    if (!res.success) {
        alert("Bulk action failed");
        return;
    }

    loadPosts(currentPage, currentSearch);
});
    /* =========================
       MODAL (CREATE / EDIT)
    ========================== */

    createBtn.addEventListener("click", () => {
            window.location.href = "/admin/create";
    });

    document.getElementById("savePostBtn").addEventListener("click", async () => {

        const id = document.getElementById("postId").value;

        const payload = {
            title: document.getElementById("postTitle").value,
            category: document.getElementById("postCategory").value,
            content: document.getElementById("postContent").value
        };

        if (id) {
            await api('admin_update_post', { id, ...payload });
        } else {
            await api('admin_create_post', payload);
        }

        modal.hide();
        loadPosts(currentPage, currentSearch);
    });

    async function openEditModal(id){
        const post = await api('admin_get_post', { id });

        document.getElementById("postId").value = post.id;
        document.getElementById("postTitle").value = post.title;
        document.getElementById("postCategory").value = post.category;
        document.getElementById("postContent").value = post.description;

        modal.show();
    }

    /* =========================
       INIT
    ========================== */
    loadPosts();
}