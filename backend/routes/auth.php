<?php
require_once("../config/db.php");
require_once("../utils/jwt.php");

$method = $_SERVER['REQUEST_METHOD'];
$data = json_decode(file_get_contents("php://input"), true);

function getBearerToken() {
    $headers = getallheaders();
    $authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : '';
    return str_replace('Bearer ', '', $authHeader);
}

if ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "register") {
    // Register user
    $full_name = htmlspecialchars(strip_tags($data['full_name']));
    $email = htmlspecialchars(strip_tags($data['email']));
    $password = password_hash($data['password'], PASSWORD_BCRYPT);

    try {
        // Default role = user (unless you want to assign admin manually)
        $role = "user";

        $stmt = $conn->prepare("INSERT INTO users (full_name, email, password, role) VALUES (:full_name, :email, :password, :role)");
        $stmt->bindParam(":full_name", $full_name);
        $stmt->bindParam(":email", $email);
        $stmt->bindParam(":password", $password);
        $stmt->bindParam(":role", $role);
        $stmt->execute();

        echo json_encode(["message" => "User registered successfully"]);
    } catch (PDOException $e) {
        echo json_encode(["error" => "Registration failed: " . $e->getMessage()]);
    }
}

elseif ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "login") {
    // Login user
    $email = htmlspecialchars(strip_tags($data['email']));
    $password = $data['password'];

    $stmt = $conn->prepare("SELECT * FROM users WHERE email = :email LIMIT 1");
    $stmt->bindParam(":email", $email);
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password'])) {
        $token = generateJWT($user['id'], $user['role']);
        echo json_encode([
            "message" => "Login successful",
            "token" => $token,
            "role" => $user['role'] 
        ]);
    } else {
        echo json_encode(["error" => "Invalid credentials"]);
    }
}

elseif ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "request_reset") {
    // MVP password reset: generate token and return it (no email delivery yet)
    $email = htmlspecialchars(strip_tags($data['email']));

    $stmt = $conn->prepare("SELECT id FROM users WHERE email = :email LIMIT 1");
    $stmt->bindParam(":email", $email);
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(["message" => "If the account exists, a reset token has been created."]);
        exit;
    }

    $token = bin2hex(random_bytes(16));
    $tokenHash = password_hash($token, PASSWORD_BCRYPT);
    $expiresAt = date("Y-m-d H:i:s", time() + 3600);

    $cleanup = $conn->prepare("DELETE FROM password_resets WHERE user_id = :user_id");
    $cleanup->bindParam(":user_id", $user['id']);
    $cleanup->execute();

    $insert = $conn->prepare("INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (:user_id, :token_hash, :expires_at)");
    $insert->bindParam(":user_id", $user['id']);
    $insert->bindParam(":token_hash", $tokenHash);
    $insert->bindParam(":expires_at", $expiresAt);
    $insert->execute();

    echo json_encode([
        "message" => "Reset token created. Use it to set a new password.",
        "reset_token" => $token,
        "expires_at" => $expiresAt
    ]);
}

elseif ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "reset_password") {
    // Reset password using email + token
    $email = htmlspecialchars(strip_tags($data['email']));
    $token = isset($data['token']) ? $data['token'] : "";
    $newPassword = isset($data['new_password']) ? $data['new_password'] : "";

    if (!$email || !$token || !$newPassword) {
        echo json_encode(["error" => "Missing email, token, or new_password"]);
        exit;
    }

    $stmt = $conn->prepare("SELECT id, password FROM users WHERE email = :email LIMIT 1");
    $stmt->bindParam(":email", $email);
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(["error" => "Invalid reset request"]);
        exit;
    }

    $resetStmt = $conn->prepare("SELECT token_hash, expires_at FROM password_resets WHERE user_id = :user_id ORDER BY created_at DESC LIMIT 1");
    $resetStmt->bindParam(":user_id", $user['id']);
    $resetStmt->execute();
    $reset = $resetStmt->fetch(PDO::FETCH_ASSOC);

    if (!$reset || strtotime($reset['expires_at']) < time() || !password_verify($token, $reset['token_hash'])) {
        echo json_encode(["error" => "Invalid or expired token"]);
        exit;
    }

    $hashed = password_hash($newPassword, PASSWORD_BCRYPT);
    $update = $conn->prepare("UPDATE users SET password = :password WHERE id = :id");
    $update->bindParam(":password", $hashed);
    $update->bindParam(":id", $user['id']);
    $update->execute();

    $cleanup = $conn->prepare("DELETE FROM password_resets WHERE user_id = :user_id");
    $cleanup->bindParam(":user_id", $user['id']);
    $cleanup->execute();

    echo json_encode(["message" => "Password reset successfully"]);
}

elseif ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "change_password") {
    // Change password for authenticated user
    $token = getBearerToken();
    $userData = validateJWT($token);

    if (!$userData) {
        echo json_encode(["error" => "Unauthorized"]);
        exit;
    }

    $currentPassword = isset($data['current_password']) ? $data['current_password'] : "";
    $newPassword = isset($data['new_password']) ? $data['new_password'] : "";

    if (!$currentPassword || !$newPassword) {
        echo json_encode(["error" => "Missing current_password or new_password"]);
        exit;
    }

    $stmt = $conn->prepare("SELECT password FROM users WHERE id = :id LIMIT 1");
    $stmt->bindParam(":id", $userData->user_id);
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user || !password_verify($currentPassword, $user['password'])) {
        echo json_encode(["error" => "Current password is incorrect"]);
        exit;
    }

    $hashed = password_hash($newPassword, PASSWORD_BCRYPT);
    $update = $conn->prepare("UPDATE users SET password = :password WHERE id = :id");
    $update->bindParam(":password", $hashed);
    $update->bindParam(":id", $userData->user_id);
    $update->execute();

    echo json_encode(["message" => "Password changed successfully"]);
}

else {
    echo json_encode(["error" => "Invalid request"]);
}
?>
