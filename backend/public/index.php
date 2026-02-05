<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once("../config/db.php");

$request = $_SERVER['REQUEST_URI'];
$method = $_SERVER['REQUEST_METHOD'];

if (strpos($request, "/auth") !== false) {
    require_once("../routes/auth.php");
} elseif (strpos($request, "/application") !== false) {
    require_once("../routes/application.php");
} elseif (strpos($request, "/admin") !== false) {
    require_once("../routes/admin.php");
} elseif (strpos($request, "/document") !== false) {
    require_once("../routes/document.php");
} else {
    echo json_encode(["message" => "Invalid endpoint"]);
}
?>
