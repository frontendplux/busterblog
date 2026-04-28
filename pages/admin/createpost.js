import { company } from "../../module.js";

export async function createPost() {
    const get_id = new URLSearchParams(window.location.search).get("id") ?? 0;

    const req = await fetch(company.server, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            action: "admin_fetch_post_by_id",
            id: get_id
        })
    });

    const response = await req.json();

    const blog = response.success ? response.data : null;
    const categories = response.categories || []; // IMPORTANT: should come separately or adjust backend

    return /*html*/`
        <div class="bg-white border-bottom py-3 mb-4">
            <div class="container-fluid px-lg-5 d-flex justify-content-between align-items-center">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb mb-0 small fw-bold text-uppercase">
                        <li class="breadcrumb-item"><a href="#" class="text-danger text-decoration-none">Dashboard</a></li> 
                        <li class="breadcrumb-item active">New Story</li>
                    </ol>
                </nav>
                <div class="d-flex gap-2">
                    <button id="saveDraftBtn" class="btn btn-outline-dark btn-sm rounded-0 fw-bold text-uppercase px-3">
                        Save Draft
                    </button>
                    <button id="previewBtn" class="btn btn-danger btn-sm rounded-0 fw-bold text-uppercase px-3">
                        Preview
                    </button>
                </div>
            </div>
        </div>

        <main class="container-fluid px-lg-5 pb-5">
            <div class="row g-4">

                <div class="col-lg-8">
                    <div class="card border-0 shadow-sm rounded-0">
                        <div class="card-body p-4 p-md-5">

                            <div class="mb-4">
                                <label class="small fw-black text-uppercase text-muted mb-2">Headline</label>
                                <textarea id="title"
                                    class="form-control rounded-0 border-0 border-bottom border-dark fs-2 fw-black p-0 shadow-none"
                                    rows="2"
                                    maxlength="110"
                                    placeholder="The headline goes here..."
                                    style="resize:none;">${blog?.title || ""}</textarea>

                                <div class="form-text text-end x-small fw-bold">
                                    <span id="titleCount">0</span> / 110 CHARACTERS
                                </div>
                            </div>

                            <div class="mb-5">
                                <label class="small fw-black text-uppercase text-muted mb-2">Sub-headline (Excerpt)</label>
                                <textarea id="excerpt"
                                    class="form-control rounded-0 border-light-subtle bg-light small"
                                    rows="3"
                                    placeholder="A brief summary for the homepage...">${blog?.description || ""}</textarea>
                            </div>

                            <div id="editor" style="min-height:500px;">
                                ${blog?.content || ""}
                            </div>

                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="position-sticky" style="top: 2rem;">

                        <div class="card border-0 shadow-sm rounded-0 mb-4">
                            <div class="card-header bg-dark text-white py-3">
                                <h6 class="fw-black text-uppercase m-0 small">Featured Media</h6>
                            </div>
                            <div class="card-body">

                                <div id="uploadBox"
                                     class="border border-2 border-dashed d-flex flex-column align-items-center justify-content-center p-4 text-muted"
                                     style="min-height: 200px;">
                                    <i class="bi bi-cloud-arrow-up fs-1 mb-2"></i>
                                    <p class="small fw-bold mb-0">Click to upload image</p>
                                    <span class="x-small">Recommended: 1600 x 900px</span>
                                </div>

                                <input id="thumbnail"
                                       type="text"
                                       class="form-control form-control-sm rounded-0 mt-3"
                                       value="${blog?.thumbnail || ""}"
                                       placeholder="Image URL / Upload path">

                            </div>
                        </div>

                        <div class="card border-0 shadow-sm rounded-0 mb-4">
                            <div class="card-header bg-white border-bottom border-3 border-danger py-3">
                                <h6 class="fw-black text-uppercase m-0 small">Story Settings</h6>
                            </div>

                            <div class="card-body">

                                <select id="category" class="form-select form-select-sm rounded-0 border-dark mb-3">
                                    <option disabled ${!blog ? "selected" : ""}>Select Category</option>

                                    ${
                                        categories.map(c => `
                                            <option value="${c.slug}" ${blog?.category === c.slug ? "selected" : ""}>
                                                ${c.name}
                                            </option>
                                        `).join("")
                                    }
                                </select>

                                <input id="tags"
                                       type="text"
                                       class="form-control form-control-sm rounded-0 border-dark mb-3"
                                       placeholder="Tags"
                                       value="${blog?.keywords || ""}">

                                <div class="form-check form-switch mb-3">
                                    <input id="breaking"
                                        class="form-check-input rounded-0"
                                        type="checkbox"
                                        ${blog?.breaking ? "checked" : ""}>
                                    <label class="form-check-label small fw-bold">Breaking News</label>
                                </div>

                                <button id="submitBtn" class="btn btn-danger w-100 rounded-0 fw-black text-uppercase">
                                    Submit to Editor
                                </button>

                                <div id="errorBox" class="text-danger small fw-bold mt-3"></div>

                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </main>
    `;
}

export async function createPostFunction() {

    const get_id = new URLSearchParams(window.location.search).get("id");

    /* =========================
       ELEMENTS
    ========================== */
    const title = document.getElementById("title");
    const excerpt = document.getElementById("excerpt");
    const category = document.getElementById("category");
    const tags = document.getElementById("tags");
    const thumbnail = document.getElementById("thumbnail");
    const breaking = document.getElementById("breaking");
    const errorBox = document.getElementById("errorBox");
    const titleCount = document.getElementById("titleCount");

    const submitBtn = document.getElementById("submitBtn");
    const draftBtn = document.getElementById("saveDraftBtn");
    const uploadBox = document.getElementById("uploadBox");

    let quill;

    /* =========================
       API HELPER
    ========================== */
    async function api(action, payload = {}) {
        const res = await fetch(company.server, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action, ...payload })
        });

        return await res.json();
    }

    /* =========================
       LOADING STATE
    ========================== */
    function setLoading(btn, state) {
        btn.disabled = state;
        btn.innerText = state ? "Processing..." : btn.dataset.text;
    }

    /* =========================
       PAYLOAD
    ========================== */
    function getPayload(status) {
        const author_id = localStorage.getItem("user_id");

        if (!author_id) {
            alert("User not logged in");
            return null;
        }

        return {
            id: get_id || null,
            author_id,
            title: title.value.trim(),
            description: excerpt.value.trim(),
            content: quill.root.innerHTML,
            category: category.value,
            keywords: tags.value,
            thumbnail: thumbnail.value || "",
            breaking: breaking.checked ? 1 : 0,
            status
        };
    }

    /* =========================
       INIT EDITOR
    ========================== */
    quill = new Quill("#editor", {
        theme: "snow",
        placeholder: "Start writing your story...",
        modules: {
            toolbar: [
                ["bold", "italic", "underline", "strike"],
                ["blockquote", "code-block"],
                [{ header: 1 }, { header: 2 }],
                [{ list: "ordered" }, { list: "bullet" }],
                ["link", "image", "video"],
                ["clean"]
            ]
        }
    });

    /* =========================
       LOAD EDIT DATA
    ========================== */
    if (get_id) {
        try {
            const res = await api("fetch_post_by_id", { id: get_id });

            if (res.success && res.data) {
                const post = res.data;

                title.value = post.title || "";
                excerpt.value = post.description || "";
                category.value = post.category || "";
                tags.value = post.keywords || "";
                thumbnail.value = post.thumbnail || "";
                breaking.checked = post.breaking == 1;

                setTimeout(() => {
                    quill.clipboard.dangerouslyPasteHTML(post.content || "");
                }, 100);
            }
        } catch (err) {
            console.error("Edit load failed:", err);
        }
    }

    /* =========================
       TITLE COUNT
    ========================== */
    title.addEventListener("input", () => {
        titleCount.textContent = title.value.length;
    });

    /* =========================
       IMAGE UPLOAD (ONLY ONCE)
    ========================== */
    // if (uploadBox) {
    //     uploadBox.addEventListener("click", () => {

    //         const input = document.createElement("input");
    //         input.type = "file";
    //         input.accept = "image/*";

    //         input.onchange = async (e) => {
    //             const file = e.target.files[0];
    //             if (!file) return;

    //           const form = new FormData();
    //             form.append("action", "upload_image"); // ✅ VERY IMPORTANT
    //             form.append("file", file);

    //             const res = await fetch(company.server, {
    //                 method: "POST",
    //                 body: form
    //             });

    //             const data = await res.json();

    //             if (data.success) {
    //                 thumbnail.value = data.url;

    //                 uploadBox.innerHTML = `
    //                     <img src="${data.url}" style="max-width:100%;max-height:180px;object-fit:cover;">
    //                 `;
    //             } else {
    //                 alert("Upload failed");
    //             }
    //         };

    //         input.click();
    //     });
    // }

    if (uploadBox) {
    uploadBox.addEventListener("click", () => {

        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";

        input.onchange = async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const form = new FormData();
            form.append("action", "upload_image"); // ✅ important
            form.append("file", file);

            const res = await fetch(company.server, {
                method: "POST",
                body: form
            });

            const data = await res.json();

            if (data.success) {
                thumbnail.value = data.url;

                uploadBox.innerHTML = `
                    <img src="${data.url}" 
                         style="max-width:100%;max-height:180px;object-fit:cover;">
                `;
            } else {
                alert(data.message || "Upload failed");
            }
        };

        input.click();
    });
}
    /* =========================
       VALIDATION
    ========================== */
    function validate() {
        if (!title.value.trim()) return "Title required";
        if (title.value.trim().length < 10) return "Title too short";
        if (!excerpt.value.trim()) return "Excerpt required";
        if (!category.value) return "Select category";

        const html = quill.root.innerHTML;
        if (!html || html === "<p><br></p>") return "Content required";

        return null;
    }

    /* =========================
       SUBMIT
    ========================== */
    submitBtn.dataset.text = submitBtn.innerText;

    submitBtn.addEventListener("click", async () => {

        errorBox.innerText = "";

        const err = validate();
        if (err) return errorBox.innerText = err;

        setLoading(submitBtn, true);

        const payload = getPayload("pending");
        if (!payload) return;

        const action = get_id ? "admin_update_post" : "admin_create_post";

        const res = await api(action, payload);

        setLoading(submitBtn, false);

        if (!res.success) {
            errorBox.innerText = res.message || "Failed";
            return;
        }

        location.href = "/admin/posts";
    });

    /* =========================
       DRAFT
    ========================== */
    if (draftBtn) {
        draftBtn.dataset.text = draftBtn.innerText;

        draftBtn.addEventListener("click", async () => {

            setLoading(draftBtn, true);

            const payload = getPayload("draft");
            if (!payload) return;

            const action = get_id ? "admin_update_post" : "admin_create_post";

            await api(action, payload);

            setLoading(draftBtn, false);

            alert("Draft saved");
        });
    }
}