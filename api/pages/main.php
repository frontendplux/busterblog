<?php 

class Main {
    private $conn;

    public function __construct($conn) {
        $this->conn = $conn;
    }

    // =========================
    // ✅ LANDING PAGE
    // =========================
    public function landing($data) {

        $offset = (int)($data['offset'] ?? 0);
        $limit  = (int)($data['limit'] ?? 30);

        $sql = "
            SELECT 
                b.id, b.author_id, b.title, b.slug, b.description,
                b.category, b.thumbnail, b.views, b.status, b.created_at,

                a.username,
                a.firstname, 
                a.lastname,
                a.social_space,
                a.profile_pic_url,

                ab.total_blog_from_author,
                tb.total_blog,
                cat.name as cat_name

            FROM blog b
            JOIN author a ON b.author_id = a.id
            join categories cat on b.category=cat.slug

            LEFT JOIN (
                SELECT author_id, COUNT(*) AS total_blog_from_author
                FROM blog
                WHERE status = 'published'
                GROUP BY author_id
            ) ab ON ab.author_id = b.author_id

            CROSS JOIN (
                SELECT COUNT(*) AS total_blog 
                FROM blog 
                WHERE status = 'published'
            ) tb

            WHERE b.status = 'published'
            ORDER BY b.id DESC
            LIMIT $offset, $limit
        ";

        $result = $this->conn->query($sql);
        $blogs = $result ? $result->fetch_all(MYSQLI_ASSOC) : [];

        return [
            'data' => [
                'blogs' => $blogs,
                'most_viewed' => $this->fetch_most_viewed(5),
                'categories' => $this->fetch_all_categories()
            ],
            'meta' => [
                'offset' => $offset,
                'limit' => $limit,
                'count' => count($blogs),
                'total' => !empty($blogs) ? ($blogs[0]['total_blog'] ?? 0) : 0,
                'has_more' => count($blogs) === $limit
            ]
        ];
    }

    // =========================
    // ✅ MOST VIEWED
    // =========================
    public function fetch_most_viewed($limit = 5) {

        $limit = (int)$limit;

        $sql = "
            SELECT 
                b.id, b.title, b.slug, b.thumbnail, b.views,
                b.category AS category_name,
                a.username,
                a.firstname,
                a.lastname
            FROM blog b
            JOIN author a ON b.author_id = a.id
            WHERE b.status = 'published'
            ORDER BY b.views DESC
            LIMIT $limit
        ";

        $result = $this->conn->query($sql);
        return $result ? $result->fetch_all(MYSQLI_ASSOC) : [];
    }

    // =========================
    // ✅ FETCH BY CATEGORY
    // =========================
    public function fetch_blog_category($category) {

        $stmt = $this->conn->prepare("
            SELECT 
                b.id, b.title, b.slug, b.thumbnail, b.description,
                a.username,
                a.firstname,
                a.lastname
            FROM blog b
            JOIN author a ON b.author_id = a.id
            WHERE b.category = ? 
            AND b.status = 'published'
            ORDER BY b.id DESC
        ");

        $stmt->bind_param("s", $category);
        $stmt->execute();

        return $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
    }

    // =========================
    // ✅ FETCH SINGLE POST
    // =========================
    public function fetch_blog_post($slug) {

        $stmt = $this->conn->prepare("
            SELECT 
                b.*,
                a.username, 
                a.firstname, 
                a.lastname,
                a.social_space
            FROM blog b
            JOIN author a ON b.author_id = a.id
            WHERE b.slug = ? 
            AND b.status = 'published'
            LIMIT 1
        ");

        $stmt->bind_param("s", $slug);
        $stmt->execute();

        return $stmt->get_result()->fetch_assoc() ?: null;
    }

    // =========================
    // ✅ FETCH BY AUTHOR
    // =========================
    public function fetch_blog_by_author($author_id) {

        $author_id = (int)$author_id;

        $stmt = $this->conn->prepare("
            SELECT 
                b.id, b.title, b.slug, b.thumbnail, b.description,
                b.category, b.views, b.created_at
            FROM blog b
            WHERE b.author_id = ? 
            AND b.status = 'published'
            ORDER BY b.id DESC
        ");

        $stmt->bind_param("i", $author_id);
        $stmt->execute();

        return $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
    }

    // =========================
    // ✅ FETCH ALL CATEGORIES
    // =========================
    public function fetch_all_categories() {

        $sql = "
            SELECT id, name, slug, description, status
            FROM categories
            WHERE status = 'active'
            ORDER BY name ASC
        ";

        $result = $this->conn->query($sql);
        return $result ? $result->fetch_all(MYSQLI_ASSOC) : [];
    }

    public function checkers($data){

    $slug = $data['slug'] ?? '';

    if (!$slug) {
        return [
            "success" => false,
            "message" => "Invalid slug"
        ];
    }

    // ✅ 1. Check category
    $stmt = $this->conn->prepare("
        SELECT * FROM categories 
        WHERE slug = ? AND status = 'active'
        LIMIT 1
    ");
    $stmt->bind_param("s", $slug);
    $stmt->execute();
    $category = $stmt->get_result()->fetch_assoc();

    if ($category) {
        return [
            "success" => true,
            "action" => "category",
            "data" => $category
        ];
    }

    // ✅ 2. Check blog (only published)
    $stmt = $this->conn->prepare("
        SELECT b.*, a.username, a.firstname, a.lastname
        FROM blog b
        JOIN author a ON b.author_id = a.id
        WHERE b.slug = ? AND b.status = 'published'
        LIMIT 1
    ");
    $stmt->bind_param("s", $slug);
    $stmt->execute();
    $blog = $stmt->get_result()->fetch_assoc();

    if ($blog) {
        return [
            "success" => true,
            "action" => "blog",
            "data" => $blog
        ];
    }

    // ✅ 3. Check author
    $stmt = $this->conn->prepare("
        SELECT id, username, firstname, lastname, profile_pic_url, bio
        FROM author 
        WHERE username = ? AND status = 'active'
        LIMIT 1
    ");
    $stmt->bind_param("s", $slug);
    $stmt->execute();
    $author = $stmt->get_result()->fetch_assoc();

    if ($author) {
        return [
            "success" => true,
            "action" => "author",
            "data" => $author
        ];
    }

    // ❌ Not found
    return [
        "success" => false,
        "message" => "Not found"
    ];
 }


public function fetch_category($data){

    $categorySlug = $data['category'] ?? '';

    // ✅ FIX: ensure it's a string
    if (is_array($categorySlug)) {
        $categorySlug = $categorySlug['slug'] ?? '';
    }

    $categorySlug = trim($categorySlug);

    $offset = (int)($data['offset'] ?? 0);
    $limit  = (int)($data['limit'] ?? 10);

    if (!$categorySlug) {
        return [
            "success" => false,
            "message" => "Invalid category"
        ];
    }

    // ✅ 1. Get category info
    $stmt = $this->conn->prepare("
        SELECT id, name, slug, description 
        FROM categories 
        WHERE slug = ? AND status = 'active'
        LIMIT 1
    ");
    $stmt->bind_param("s", $categorySlug);
    $stmt->execute();
    $category = $stmt->get_result()->fetch_assoc();

    if (!$category) {
        return [
            "success" => false,
            "message" => "Category not found"
        ];
    }

    // ✅ 2. Fetch blogs
    $stmt = $this->conn->prepare("
        SELECT 
            b.*,
            a.firstname,
            a.lastname,
            a.profile_pic_url
        FROM blog b
        JOIN author a ON b.author_id = a.id
        WHERE b.category = ? 
        AND b.status = 'published'
        ORDER BY b.id DESC
        LIMIT ?, ?
    ");
    $stmt->bind_param("sii", $categorySlug, $offset, $limit);
    $stmt->execute();
    $blogs = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

    // ✅ 3. Sidebar categories
    $cats = $this->conn->query("
        SELECT name, slug 
        FROM categories 
        WHERE status = 'active'
        ORDER BY name ASC
    ")->fetch_all(MYSQLI_ASSOC);

    return [
        "success" => true,
        "data" => [
            "blogs" => $blogs,
            "category_info" => $category,
            "categories" => $cats
        ],
        "meta" => [
            "offset" => $offset,
            "limit" => $limit,
            "count" => count($blogs),
            "has_more" => count($blogs) === $limit
        ]
    ];
}
}


class Admin {

    private $conn;

    public function __construct($conn) {
        $this->conn = $conn;
    }

    public function admin_login($data) {

        $identifier = trim($data['identifier'] ?? '');
        $password   = trim($data['password'] ?? '');

        // ✅ Validation
        if (!$identifier || !$password) {
            return [
                "success" => false,
                "message" => "All fields are required"
            ];
        }

        // ✅ Find admin
        $stmt = $this->conn->prepare("
            SELECT id, username, email, password, role, status, firstname, lastname
            FROM author 
            WHERE (email = ? OR username = ?) 
            AND role = 'admin'
            LIMIT 1
        ");

        $stmt->bind_param("ss", $identifier, $identifier);
        $stmt->execute();

        $result = $stmt->get_result();
        $user = $result->fetch_assoc();

        // ❌ Not found
        if (!$user) {
            return [
                "success" => false,
                "message" => "Invalid credentials".password_hash('qwerty', PASSWORD_DEFAULT)
            ];
        }

        // ❌ Inactive account
        if ($user['status'] !== 'active') {
            return [
                "success" => false,
                "message" => "Account is disabled"
            ];
        }

        // ❌ Wrong password
        if (!password_verify($password, $user['password'])) {
            return [
                "success" => false,
                "message" => "Invalid credentials"
            ];
        }

        // ✅ Generate UID
        $uid = uniqid($user['firstname'] . '-' . $user['lastname'] . '_');

        // ✅ Update user UID
        $stmt = $this->conn->prepare("
            UPDATE author 
            SET uid = ? 
            WHERE id = ?
            LIMIT 1
        ");

        $stmt->bind_param("si", $uid, $user['id']);
        $stmt->execute();

        return [
            "success" => true,
            "message" => "Login successful",
            "data" => [
                "id" => $user['id'],
                "uid" => $uid
            ]
        ];
    }


    // =========================
// ✅ FETCH POSTS (ADMIN)
// =========================
public function get_posts($data){

    $page = (int)($data['page'] ?? 1);
    $limit = 10;
    $offset = ($page - 1) * $limit;

    $search = trim($data['search'] ?? '');

    $searchQuery = "";
    if ($search) {
        $search = "%$search%";
        $searchQuery = "AND (b.title LIKE ? OR a.username LIKE ?)";
    }

    // Count total
    $countSql = "
        SELECT COUNT(*) as total
        FROM blog b
        JOIN author a ON b.author_id = a.id
        WHERE 1=1 $searchQuery
    ";

    $stmt = $this->conn->prepare($countSql);

    if ($searchQuery) {
        $stmt->bind_param("ss", $search, $search);
    }

    $stmt->execute();
    $total = $stmt->get_result()->fetch_assoc()['total'];

    // Fetch posts
    $sql = "
        SELECT 
            b.id, b.title, b.category, b.status, b.created_at,
            a.username as author
        FROM blog b
        JOIN author a ON b.author_id = a.id
        WHERE 1=1 $searchQuery
        ORDER BY b.id DESC
        LIMIT ?, ?
    ";

    $stmt = $this->conn->prepare($sql);

    if ($searchQuery) {
        $stmt->bind_param("ssii", $search, $search, $offset, $limit);
    } else {
        $stmt->bind_param("ii", $offset, $limit);
    }

    $stmt->execute();
    $posts = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

    // Stats
    $stats = [
        "pending" => $this->count_status("pending"),
        "flagged" => $this->count_status("rejected")
    ];

    return [
        "posts" => $posts,
        "totalPages" => ceil($total / $limit),
        "stats" => $stats
    ];
}


private function count_status($status){
    $stmt = $this->conn->prepare("SELECT COUNT(*) as total FROM blog WHERE status = ?");
    $stmt->bind_param("s", $status);
    $stmt->execute();
    return $stmt->get_result()->fetch_assoc()['total'];
}


public function get_post($id){
    $stmt = $this->conn->prepare("SELECT * FROM blog WHERE id = ? LIMIT 1");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    return $stmt->get_result()->fetch_assoc();
}



public function delete_post($id){

    $stmt = $this->conn->prepare("DELETE FROM blog WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    return ["success" => true];
}


public function approve_post($id){
    $stmt = $this->conn->prepare("UPDATE blog SET status = 'published' WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    return ["success" => true];
}

public function reject_post($id){
    $stmt = $this->conn->prepare("UPDATE blog SET status = 'rejected' WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    return ["success" => true];
}



public function bulk_action($data){

    $action = $data['actionType'] ?? ''; // ✅ FIXED
    $ids = $data['ids'] ?? [];

    if (!$action || empty($ids)) {
        return ["success" => false, "message" => "Invalid bulk request"];
    }

    $idsStr = implode(',', array_map('intval', $ids));

    if ($action === "approve") {
        $sql = "UPDATE blog SET status = 'published' WHERE id IN ($idsStr)";
    } elseif ($action === "reject") {
        $sql = "UPDATE blog SET status = 'rejected' WHERE id IN ($idsStr)";
    } elseif ($action === "delete") {
        $sql = "DELETE FROM blog WHERE id IN ($idsStr)";
    } else {
        return ["success" => false];
    }

    $this->conn->query($sql);

    return ["success" => true];
}


public function create_post($data) {

    $author_id   = (int)($data['author_id'] ?? 0);
    $title       = trim($data['title'] ?? '');
    $category    = trim($data['category'] ?? '');
    $content     = $data['content'] ?? '';
    $description = trim($data['description'] ?? '');
    $thumbnail   = trim($data['thumbnail'] ?? '');
    $tags        = trim($data['tags'] ?? '');
    $status      = trim($data['status'] ?? 'pending');

    if (!$author_id || !$title || !$content || !$category) {
        return [
            "success" => false,
            "message" => "Missing required fields"
        ];
    }

    // slug generator
    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title)));
    $slug = $slug . '-' . time(); // avoid duplicates

    $stmt = $this->conn->prepare("
        INSERT INTO blog
        (author_id, title, slug, content, category, description, keywords, thumbnail, views, status, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, NOW(), NOW())
    ");

    $stmt->bind_param(
        "issssssss",
        $author_id,
        $title,
        $slug,
        $content,
        $category,
        $description,
        $tags,
        $thumbnail,
        $status
    );

    if ($stmt->execute()) {
        return [
            "success" => true,
            "message" => "Post created",
            "post_id" => $stmt->insert_id,
            "slug" => $slug
        ];
    }

    return [
        "success" => false,
        "message" => "Failed to create post"
    ];
}


public function update_post($id, $data) {

    $id = (int)$id;

    $title       = trim($data['title'] ?? '');
    $category    = trim($data['category'] ?? '');
    $content     = $data['content'] ?? '';
    $description = trim($data['description'] ?? '');
    $thumbnail   = trim($data['thumbnail'] ?? '');
    $tags        = trim($data['tags'] ?? '');

    if (!$id || !$title || !$content) {
        return [
            "success" => false,
            "message" => "Invalid update request"
        ];
    }

    $stmt = $this->conn->prepare("
        UPDATE blog SET
            title = ?,
            content = ?,
            category = ?,
            description = ?,
            keywords = ?,
            thumbnail = ?,
            updated_at = NOW()
        WHERE id = ?
    ");

    $stmt->bind_param(
        "ssssssi",
        $title,
        $content,
        $category,
        $description,
        $tags,
        $thumbnail,
        $id
    );

    return [
        "success" => $stmt->execute(),
        "message" => $stmt->execute() ? "Post updated" : "Update failed"
    ];
}


public function admin_fetch_post_by_id($data) {

    $id = (int)($data['id'] ?? 0);

    // 1. Get post only if ID exists
    $post = null;

    if ($id > 0) {
        $stmt = $this->conn->prepare("
            SELECT *
            FROM blog
            WHERE id = ?
            LIMIT 1
        ");

        $stmt->bind_param("i", $id);
        $stmt->execute();
        $post = $stmt->get_result()->fetch_assoc();
    }

    // 2. Get categories ALWAYS
    $cats = $this->conn->query("
        SELECT id, name, slug
        FROM categories
        WHERE status = 'active'
        ORDER BY name ASC
    ")->fetch_all(MYSQLI_ASSOC);

    return [
        "success" => true,
        "data" => $post, // null if new post
        "categories" => $cats
    ];
}


public function upload_image() {
      if (!isset($_FILES['file'])) {
        echo json_encode([
            "success" => false,
            "message" => "No file uploaded"
        ]);
        exit;
    }

    $file = $_FILES['file'];

    // =========================
    // VALIDATION
    // =========================
    $allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];

    if (!in_array($file['type'], $allowed)) {
        echo json_encode([
            "success" => false,
            "message" => "Invalid file type"
        ]);
        exit;
    }

    if ($file['size'] > 5 * 1024 * 1024) { // 5MB
        echo json_encode([
            "success" => false,
            "message" => "File too large"
        ]);
        exit;
    }

    // =========================
    // UPLOAD
    // =========================
    $uploadDir = __DIR__ . "/../../uploads/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = "img_" . time() . "_" . rand(1000,9999) . "." . $ext;

    $path = $uploadDir . $filename;

    if (move_uploaded_file($file['tmp_name'], $path)) {

        // ⚠️ IMPORTANT: adjust your domain/path
        $url = "/uploads/" . $filename;

        echo json_encode([
            "success" => true,
            "url" => $filename
        ]);
        exit;
    }

    echo json_encode([
        "success" => false,
        "message" => "Upload failed"
    ]);
    exit;
    // ✅ This is a placeholder. You should implement actual image upload logic here.
}



public function check_auth($data) {

    $user_id = (int)($data['user_id'] ?? 0);
    $uid     = trim($data['uid'] ?? '');

    if (!$user_id || !$uid) {
        return ["success" => false];
    }

    $stmt = $this->conn->prepare("
        SELECT id 
        FROM author 
        WHERE id = ? AND uid = ? 
        AND status = 'active' and role='admin'
        LIMIT 1
    ");

    $stmt->bind_param("is", $user_id, $uid);
    $stmt->execute();

    $user = $stmt->get_result()->fetch_assoc();

    return [
        "success" => $user ? true : false
    ];
}


public function get_categories($data){

    $page  = (int)($data['page'] ?? 1);
    $limit = 10;
    $offset = ($page - 1) * $limit;

    // ✅ Total count
    $totalRes = $this->conn->query("SELECT COUNT(*) as total FROM categories");
    $total = $totalRes->fetch_assoc()['total'];

    // ✅ Fetch paginated data
    $stmt = $this->conn->prepare("
        SELECT id, name, keywords, description, slug, status, created_at
        FROM categories
        ORDER BY id DESC
        LIMIT ?, ?
    ");
    $stmt->bind_param("ii", $offset, $limit);
    $stmt->execute();

    $categories = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

    return [
        "success" => true,
        "data" => $categories,
        "meta" => [
            "page" => $page,
            "limit" => $limit,
            "total" => $total,
            "totalPages" => ceil($total / $limit)
        ]
    ];
}



public function delete_category($data){

    $id = (int)($data['id'] ?? 0);

    if (!$id) {
        return ["success" => false, "message" => "Invalid ID"];
    }

    // ❗ Check if category is used in blog
    $stmt = $this->conn->prepare("
        SELECT COUNT(*) as total 
        FROM blog 
        WHERE category = (
            SELECT slug FROM categories WHERE id = ?
        )
    ");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    $count = $stmt->get_result()->fetch_assoc()['total'];

    if ($count > 0) {
        return [
            "success" => false,
            "message" => "Cannot delete: category has posts"
        ];
    }

    // ✅ Delete category
    $stmt = $this->conn->prepare("DELETE FROM categories WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    return ["success" => true];
}

public function admin_get_category($data){
    $id = (int)$data['id'];

    $stmt = $this->conn->prepare("SELECT * FROM categories WHERE id = ? LIMIT 1");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    return [
        "success" => true,
        "data" => $stmt->get_result()->fetch_assoc()
    ];
}

public function admin_create_category($data){

    $stmt = $this->conn->prepare("
        INSERT INTO categories (name, slug, keywords, description, status, created_at)
        VALUES (?, ?, ?, ?, ?, NOW())
    ");

    $stmt->bind_param("sssss",
        $data['name'],
        $data['slug'],
        $data['keywords'],
        $data['description'],
        $data['status']
    );

    return ["success" => $stmt->execute()];
}


public function admin_update_category($data){

    $stmt = $this->conn->prepare("
        UPDATE categories
        SET name=?, slug=?, keywords=?, description=?, status=?
        WHERE id=?
    ");

    $stmt->bind_param("sssssi",
        $data['name'],
        $data['slug'],
        $data['keywords'],
        $data['description'],
        $data['status'],
        $data['id']
    );

    return ["success" => $stmt->execute()];
}

}