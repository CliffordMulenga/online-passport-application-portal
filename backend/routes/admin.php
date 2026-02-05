<?php
require_once("../config/db.php");
require_once("../utils/jwt.php");

$method = $_SERVER['REQUEST_METHOD'];
$data = json_decode(file_get_contents("php://input"), true);

// Extract JWT from Authorization header
$headers = getallheaders();
$authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : '';
$token = str_replace('Bearer ', '', $authHeader);
$userData = validateJWT($token);

if (!$userData || $userData->role !== "admin") {
    echo json_encode(["error" => "Unauthorized - Admins only"]);
    exit;
}

if ($method === "GET" && isset($_GET['action']) && $_GET['action'] === "list") {
    // List all applications
    $stmt = $conn->prepare("SELECT a.id, u.full_name, a.passport_number, a.status, a.submitted_at, a.updated_at 
                            FROM applications a 
                            JOIN users u ON a.user_id = u.id 
                            ORDER BY a.submitted_at DESC");
    $stmt->execute();
    $applications = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["applications" => $applications]);
}elseif ($method === "GET" && isset($_GET['action']) && $_GET['action'] === "documents") {
    // List documents for a specific application
    $application_id = intval($_GET['application_id']);

    $stmt = $conn->prepare("SELECT id, file_name, file_path, uploaded_at 
                            FROM documents 
                            WHERE application_id = :application_id");
    $stmt->bindParam(":application_id", $application_id);
    $stmt->execute();
    $documents = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["documents" => $documents]);
}


elseif ($method === "PUT" && isset($_GET['action']) && $_GET['action'] === "update") {
    // Update application status
    $application_id = $data['application_id'];
    $new_status = $data['status'];

    try {
        $stmt = $conn->prepare("UPDATE applications SET status = :status WHERE id = :id");
        $stmt->bindParam(":status", $new_status);
        $stmt->bindParam(":id", $application_id);
        $stmt->execute();

        // Log status update
        $stmtLog = $conn->prepare("INSERT INTO status_updates (application_id, status, updated_by) VALUES (:application_id, :status, :updated_by)");
        $stmtLog->bindParam(":application_id", $application_id);
        $stmtLog->bindParam(":status", $new_status);
        $stmtLog->bindParam(":updated_by", $userData->user_id);
        $stmtLog->execute();

        echo json_encode(["message" => "Application status updated successfully"]);
    } catch (PDOException $e) {
        echo json_encode(["error" => "Update failed: " . $e->getMessage()]);
    }
}

else {
    echo json_encode(["error" => "Invalid request"]);
}
?>
