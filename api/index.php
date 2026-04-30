<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require __DIR__ . '/conn.php';
require __DIR__ . '/pages/main.php';

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data) {
    $data = $_POST;
}

$action = $data['action'] ?? '';

$main = new Main($conn);
$auth=new Admin($conn);
switch ($action) {

    case 'home':
        $res = $main->landing($data);
        echo json_encode([
            "success" => true,
            ...$res
        ]);
        break;

    case 'fetch_post':
        echo json_encode([
            "success" => true,
            "data" => $main->fetch_blog_post($data['slug'] ?? ''),
            "categories" => $main->fetch_all_categories()
        ]);
        break;

    case 'checkers':
        echo json_encode($main->checkers($data));
        break;

    case 'category':
         echo json_encode($main->fetch_category($data));
    break;

    case 'admin_login':
            
             echo json_encode($auth->admin_login($data));
    break;

    // =========================
// ✅ ADMIN: GET POSTS
// =========================
case 'admin_get_posts':
    echo json_encode($auth->get_posts($data));
break;


// =========================
// ✅ ADMIN: GET SINGLE POST
// =========================
case 'admin_get_post':
    echo json_encode($auth->get_post((int)$data['id']));
break;


// =========================
// ✅ CREATE POST
// =========================

case 'admin_create_post':
    echo json_encode($auth->create_post($data));
break;


// =========================
// ✅ UPDATE POST
// =========================
case 'admin_update_post':
    echo json_encode($auth->update_post($data['id'], $data));
break;



// =========================
// ✅ DELETE POST
// =========================
case 'admin_delete_post':
    echo json_encode(
        $auth->delete_post((int)$data['id'])
    );
break;


// =========================
// ✅ APPROVE
// =========================
case 'admin_approve_post':
    echo json_encode(
        $auth->approve_post((int)$data['id'])
    );
break;


// =========================
// ✅ REJECT
// =========================
case 'admin_reject_post':
    echo json_encode(
        $auth->reject_post((int)$data['id'])
    );
break;
 


// =========================
// ✅ BULK ACTION
// =========================
case 'admin_bulk_action':
    echo json_encode(
        $auth->bulk_action($data)
    );
break;



case 'admin_fetch_post_by_id':
     echo json_encode(
        $auth->admin_fetch_post_by_id($data)
    );
break;  

case 'admin_check_auth':
    echo json_encode($auth->check_auth($data));
break;

case 'admin_get_categories':
    echo json_encode($auth->get_categories($data));
break;


case 'admin_get_categories':
    echo json_encode($auth->get_categories($data));
break;


case 'admin_delete_category':
    echo json_encode($auth->delete_category($data));
break;


case 'admin_get_category':
    echo json_encode($auth->admin_get_category($data));
break;

case 'admin_create_category':
    echo json_encode($auth->admin_create_category($data));
break;

case 'admin_update_category':
    echo json_encode($auth->admin_update_category($data));
break;



    case 'most_viewed':
        echo json_encode([
            "success" => true,
            "data" => $main->fetch_most_viewed()
        ]);
        break;

    case 'fetch_category':
        $category = $data['category'] ?? '';
        echo json_encode([
            "success" => true,
            "data" => $main->fetch_blog_category($category)
        ]);
        break;

    case 'fetch_author':
        $author_id = (int)($data['author_id'] ?? 0);
        echo json_encode([
            "success" => true,
            "data" => $main->fetch_blog_by_author($author_id)
        ]);
        break;

    case 'upload_image':
         $auth->upload_image();
    break;

    default:
        echo json_encode([
            "success" => false,
            "message" => "Invalid actioneeeee"
        ]);
        break;
}