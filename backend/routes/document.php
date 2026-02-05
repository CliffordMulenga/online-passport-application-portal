<?php
require_once("../config/db.php");
require_once("../utils/jwt.php");

$method = $_SERVER['REQUEST_METHOD'];

// Extract JWT
$headers = getallheaders();
$authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : '';
$token = str_replace('Bearer ', '', $authHeader);
$userData = validateJWT($token);

if (!$userData) {
    echo json_encode(["error" => "Unauthorized"]);
    exit;
}

if ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "upload") {
    if (!isset($_FILES['file']) || !isset($_POST['application_id'])) {
        echo json_encode(["error" => "Missing file or application_id"]);
        exit;
    }

    $application_id = intval($_POST['application_id']);
    $file = $_FILES['file'];

    $uploadDir = __DIR__ . "/../uploads/";
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

$originalName = basename($file["name"]);
$fileName = time() . "_" . $originalName;
$filePath = $uploadDir . $fileName;

// Move file
if (move_uploaded_file($file["tmp_name"], $filePath)) {
    // ✅ Store relative path for frontend
    $relativePath = "uploads/" . $fileName;

    $stmt = $conn->prepare("INSERT INTO documents (application_id, file_name, file_path) 
                            VALUES (:application_id, :file_name, :file_path)");
    $stmt->bindParam(":application_id", $application_id);
    $stmt->bindParam(":file_name", $fileName);
    $stmt->bindParam(":file_path", $relativePath); // ✅ relative path
    $stmt->execute();

    echo json_encode(["message" => "File uploaded successfully"]);
} else {
    echo json_encode(["error" => "File upload failed"]);
}
} else {
    echo json_encode(["error" => "Invalid request"]);
}
