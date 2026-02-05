<?php
require_once("../config/db.php");
require_once("../utils/jwt.php");

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$data = json_decode(file_get_contents("php://input"), true);

// Extract JWT from Authorization header
$headers = getallheaders();
$authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : '';
$token = str_replace('Bearer ', '', $authHeader);
$userData = validateJWT($token);

if (!$userData) {
    echo json_encode(["error" => "Unauthorized"]);
    exit;
}

// submit logic
if ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "submit") {
    $user_id = $userData->user_id;
    $passport_number = uniqid("ZAM-"); // auto-generate temporary passport number

    try {
        // Check if user already has an application
        $stmt = $conn->prepare("SELECT application_id, status, passport_number 
                                FROM applications 
                                WHERE user_id = :user_id 
                                ORDER BY submitted_at DESC LIMIT 1");
        $stmt->bindParam(":user_id", $user_id);
        $stmt->execute();
        $existing = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            // Normalize status check
            $status = strtolower(trim($existing['status']));

            if ($status === 'rejected') {
                // ✅ Resubmission: update existing record
                $passport_number = $existing['passport_number'];

                $update = $conn->prepare("
                    UPDATE applications
                    SET status = 'Submitted',
                        comments = NULL,
                        age = :age,
                        passport_type = :passport_type,
                        service_option = :service_option,
                        surname = :surname,
                        other_names = :other_names,
                        dob = :dob,
                        marital_status = :marital_status,
                        occupation = :occupation,
                        height = :height,
                        eye_color = :eye_color,
                        current_address = :current_address,
                        partner_name = :partner_name,
                        partner_nationality = :partner_nationality,
                        national_status = :national_status,
                        travel_purpose = :travel_purpose,
                        travel_date = :travel_date,
                        amount = :amount,
                        payment_method = :payment_method,
                        mobile_number = :mobile_number,
                        mobile_provider = :mobile_provider,
                        bank_name = :bank_name,
                        account_number = :account_number,
                        transaction_id = :transaction_id,
                        payment_success = :payment_success,
                        updated_at = NOW()
                    WHERE application_id = :application_id
                ");

                // Bind parameters
                $update->bindParam(":age", $data['age']);
                $update->bindParam(":passport_type", $data['passportType']);
                $update->bindParam(":service_option", $data['serviceOption']);
                $update->bindParam(":surname", $data['surname']);
                $update->bindParam(":other_names", $data['otherNames']);
                $update->bindParam(":dob", $data['dob']);
                $update->bindParam(":marital_status", $data['maritalStatus']);
                $update->bindParam(":occupation", $data['occupation']);
                $update->bindParam(":height", $data['height']);
                $update->bindParam(":eye_color", $data['eyeColor']);
                $update->bindParam(":current_address", $data['currentAddress']);
                $update->bindParam(":partner_name", $data['partnerName']);
                $update->bindParam(":partner_nationality", $data['partnerNationality']);
                $update->bindParam(":national_status", $data['nationalStatus']);
                $update->bindParam(":travel_purpose", $data['travelPurpose']);
                $update->bindParam(":travel_date", $data['travelDate']);
                $update->bindParam(":amount", $data['amount']);
                $update->bindParam(":payment_method", $data['paymentMethod']);
                $update->bindParam(":mobile_number", $data['mobileNumber']);
                $update->bindParam(":mobile_provider", $data['mobileProvider']);
                $update->bindParam(":bank_name", $data['bankName']);
                $update->bindParam(":account_number", $data['accountNumber']);
                $update->bindParam(":transaction_id", $data['transactionId']);
                $update->bindParam(":payment_success", $data['paymentSuccess']);
                $update->bindParam(":application_id", $existing['application_id']);
                $update->execute();

                // ✅ Log resubmission
                $log = $conn->prepare("
                    INSERT INTO application_logs (application_id, user_id, action, details)
                    VALUES (:application_id, :user_id, 'Resubmitted', 'Application resubmitted with updated fields')
                ");
                $log->bindParam(":application_id", $existing['application_id']);
                $log->bindParam(":user_id", $user_id);
                $log->execute();

                echo json_encode([
                    "message" => "Application resubmitted successfully",
                    "passport_number" => $passport_number,
                    "transaction_id" => $data['transactionId'],
                    "application_id" => $existing['application_id']
                ]);
                exit;
            } else {
                // ❌ Block if not rejected
                $log = $conn->prepare("
                    INSERT INTO application_logs (application_id, user_id, action, details)
                    VALUES (:application_id, :user_id, 'Blocked', 'Attempted submission while active application exists')
                ");
                $log->bindParam(":application_id", $existing['application_id']);
                $log->bindParam(":user_id", $user_id);
                $log->execute();

                echo json_encode(["error" => "You already have an active application."]);
                exit;
            }
        }

        // ✅ First-time submission
        $stmt = $conn->prepare("
            INSERT INTO applications (
                user_id, passport_number,
                age, passport_type, service_option,
                surname, other_names, dob, marital_status,
                occupation, height, eye_color, current_address,
                partner_name, partner_nationality,
                national_status,
                travel_purpose, travel_date,
                amount, payment_method, mobile_number, mobile_provider,
                bank_name, account_number, transaction_id, payment_success,
                status, submitted_at
            ) VALUES (
                :user_id, :passport_number,
                :age, :passport_type, :service_option,
                :surname, :other_names, :dob, :marital_status,
                :occupation, :height, :eye_color, :current_address,
                :partner_name, :partner_nationality,
                :national_status,
                :travel_purpose, :travel_date,
                :amount, :payment_method, :mobile_number, :mobile_provider,
                :bank_name, :account_number, :transaction_id, :payment_success,
                'Submitted', NOW()
            )
        ");

        // Bind parameters
        $stmt->bindParam(":user_id", $user_id);
        $stmt->bindParam(":passport_number", $passport_number);
        $stmt->bindParam(":age", $data['age']);
        $stmt->bindParam(":passport_type", $data['passportType']);
        $stmt->bindParam(":service_option", $data['serviceOption']);
        $stmt->bindParam(":surname", $data['surname']);
        $stmt->bindParam(":other_names", $data['otherNames']);
        $stmt->bindParam(":dob", $data['dob']);
        $stmt->bindParam(":marital_status", $data['maritalStatus']);
        $stmt->bindParam(":occupation", $data['occupation']);
        $stmt->bindParam(":height", $data['height']);
        $stmt->bindParam(":eye_color", $data['eyeColor']);
        $stmt->bindParam(":current_address", $data['currentAddress']);
        $stmt->bindParam(":partner_name", $data['partnerName']);
        $stmt->bindParam(":partner_nationality", $data['partnerNationality']);
        $stmt->bindParam(":national_status", $data['nationalStatus']);
        $stmt->bindParam(":travel_purpose", $data['travelPurpose']);
        $stmt->bindParam(":travel_date", $data['travelDate']);
        $stmt->bindParam(":amount", $data['amount']);
        $stmt->bindParam(":payment_method", $data['paymentMethod']);
        $stmt->bindParam(":mobile_number", $data['mobileNumber']);
        $stmt->bindParam(":mobile_provider", $data['mobileProvider']);
        $stmt->bindParam(":bank_name", $data['bankName']);
        $stmt->bindParam(":account_number", $data['accountNumber']);
        $stmt->bindParam(":transaction_id", $data['transactionId']);
        $stmt->bindParam(":payment_success", $data['paymentSuccess']);
        $stmt->execute();

        $application_id = $conn->lastInsertId();

        // ✅ Log submission
        $log = $conn->prepare("
            INSERT INTO application_logs (application_id, user_id, action, details)
            VALUES (:application_id, :user_id, 'Submitted', 'New application submitted')
        ");
        $log->bindParam(":application_id", $application_id);
        $log->bindParam(":user_id", $user_id);
        $log->execute();

        echo json_encode([
            "message" => "Application submitted successfully",
            "passport_number" => $passport_number,
            "transaction_id" => $data['transactionId'],
            "application_id" => $application_id
        ]);
    } catch (PDOException $e) {
        echo json_encode(["error" => "Application failed: " . $e->getMessage()]);
    }
}


//upload documents
elseif ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "upload") {
    if (!isset($_FILES['file']) || !isset($_POST['application_id'])) {
        echo json_encode(["error" => "Missing file or application_id"]);
        exit;
    }

    $application_id = intval($_POST['application_id']);

    $uploadDir = realpath(__DIR__ . "/../uploads") . DIRECTORY_SEPARATOR;
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    // ✅ Delete old documents first (replace mode)
    $deleteDocs = $conn->prepare("DELETE FROM documents WHERE application_id = :application_id");
    $deleteDocs->bindParam(":application_id", $application_id);
    $deleteDocs->execute();

    // ✅ Handle multiple files properly
    $fileCount = is_array($_FILES['file']['name']) ? count($_FILES['file']['name']) : 1;

    for ($i = 0; $i < $fileCount; $i++) {
        $originalName = is_array($_FILES['file']['name']) ? basename($_FILES['file']['name'][$i]) : basename($_FILES['file']['name']);
        $tmpName     = is_array($_FILES['file']['tmp_name']) ? $_FILES['file']['tmp_name'][$i] : $_FILES['file']['tmp_name'];
        $error       = is_array($_FILES['file']['error']) ? $_FILES['file']['error'][$i] : $_FILES['file']['error'];

        if ($error === UPLOAD_ERR_OK) {
            $fileName = time() . "_" . $i . "_" . $originalName;
            $filePath = $uploadDir . $fileName;

            if (move_uploaded_file($tmpName, $filePath)) {
                $relativePath = "uploads/" . $fileName;

                $stmt = $conn->prepare("
                    INSERT INTO documents (application_id, file_name, file_path, uploaded_at)
                    VALUES (:application_id, :file_name, :file_path, NOW())
                ");
                $stmt->bindParam(":application_id", $application_id);
                $stmt->bindParam(":file_name", $fileName);
                $stmt->bindParam(":file_path", $relativePath);
                $stmt->execute();
            }
        }
    }

    echo json_encode(["message" => "Files uploaded successfully"]);
}

//applicant status logic
elseif ($method === "GET" && isset($_GET['action']) && $_GET['action'] === "status") {
    $user_id = $userData->user_id;

    try {
        $stmt = $conn->prepare("
            SELECT a.application_id, a.passport_number, a.status, a.comments, a.submitted_at, a.updated_at,
                   d.file_name, d.file_path
            FROM applications a
            LEFT JOIN documents d ON a.application_id = d.application_id
            WHERE a.user_id = :user_id
            ORDER BY a.submitted_at DESC
        ");
        $stmt->bindParam(":user_id", $user_id);
        $stmt->execute();
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($rows) {
            $applications = [];
            foreach ($rows as $row) {
                $appId = $row['application_id'];
                if (!isset($applications[$appId])) {
                    $applications[$appId] = [
                        "application_id" => $row['application_id'],
                        "passport_number" => $row['passport_number'],
                        "status" => $row['status'],
                        "comments" => $row['comments'],
                        "submitted_at" => $row['submitted_at'],
                        "updated_at" => $row['updated_at'],
                        "documents" => []
                    ];
                }
                if (!empty($row['file_name'])) {
                    $applications[$appId]["documents"][] = [
                        "file_name" => $row['file_name'],
                        "file_path" => $row['file_path']
                    ];
                }
            }
            echo json_encode(["applications" => array_values($applications)]);
        } else {
            echo json_encode(["message" => "No application found"]);
        }
    } catch (PDOException $e) {
        echo json_encode(["error" => "Status check failed: " . $e->getMessage()]);
    }
}

// Admin: update status
elseif ($method === "POST" && isset($_GET['action']) && $_GET['action'] === "admin_update") {
    $application_id = intval($data['application_id']);
    $status = $data['status']; // "Approved" or "Rejected"
    $comments = isset($data['comments']) ? $data['comments'] : null;

    try {
        $stmt = $conn->prepare("UPDATE applications SET status = :status, comments = :comments, updated_at = NOW() WHERE application_id = :application_id");
        $stmt->bindParam(":status", $status);
        $stmt->bindParam(":comments", $comments);
        $stmt->bindParam(":application_id", $application_id);
        $stmt->execute();

        echo json_encode(["message" => "Application updated successfully"]);
    } catch (PDOException $e) {
        echo json_encode(["error" => "Admin update failed: " . $e->getMessage()]);
    }
}

//list applications with filters
elseif ($method === "GET" && isset($_GET['action']) && $_GET['action'] === "admin_list") {
    // Inputs
    $status = isset($_GET['status']) ? $_GET['status'] : null;
    $passport_number = isset($_GET['passport_number']) ? $_GET['passport_number'] : null;

    // Base query returns ALL application columns + document rows
    $query = "
        SELECT a.*, d.file_name, d.file_path
        FROM applications a
        LEFT JOIN documents d ON a.application_id = d.application_id
        WHERE 1=1
    ";

    // Filters
    if ($status) {
        $query .= " AND a.status = :status";
    }
    if ($passport_number) {
        $query .= " AND a.passport_number LIKE :passport_number";
    }

    $query .= " ORDER BY a.submitted_at DESC";

    $stmt = $conn->prepare($query);
    if ($status) $stmt->bindParam(":status", $status);
    if ($passport_number) {
        $like = "%$passport_number%";
        $stmt->bindParam(":passport_number", $like);
    }
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Group documents per application and include ALL app fields
    $applications = [];
    foreach ($rows as $row) {
        $appId = $row['application_id'];

        if (!isset($applications[$appId])) {
            // Copy all application fields verbatim
            $app = $row;

            // Remove doc columns from the app-level object to avoid redundancy
            unset($app['file_name'], $app['file_path']);

            // Initialize documents array
            $app['documents'] = [];
            $applications[$appId] = $app;
        }

        // Attach documents
        if (!empty($row['file_name'])) {
            $applications[$appId]['documents'][] = [
                "file_name" => $row['file_name'],
                "file_path" => $row['file_path']
            ];
        }
    }

    echo json_encode(["applications" => array_values($applications)]);
} else {
    echo json_encode(["error" => "Invalid request"]);
}
