<?php
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

require_once __DIR__ . '/../vendor/autoload.php';

$jwt_secret = "super_secret_key"; // Change this in production

function generateJWT($user_id, $role) {
    global $jwt_secret;
    $payload = [
        "iss" => "passport_portal",
        "iat" => time(),
        "exp" => time() + (60*60), // 1 hour expiry
        "user_id" => $user_id,
        "role" => $role
    ];
    return JWT::encode($payload, $jwt_secret, 'HS256');
}

function validateJWT($token) {
    global $jwt_secret;
    try {
        $decoded = JWT::decode($token, new Key($jwt_secret, 'HS256'));
        return $decoded;
    } catch (Exception $e) {
        return false;
    }
}
?>
