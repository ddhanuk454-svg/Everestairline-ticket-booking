<?php

declare(strict_types=1);

require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
session_start();

function response(array $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function input(): array
{
    $body = file_get_contents('php://input');
    $json = $body ? json_decode($body, true) : [];
    return is_array($json) ? $json : $_POST;
}

try {
    $pdo = db();
    $requestData = input();
    $data = array_merge($_GET, $_POST, $requestData);
    $action = (string) ($_GET['action'] ?? $_POST['action'] ?? $requestData['action'] ?? '');

    if ($action === 'flights') {
        $from = $data['from'] ?? '';
        $to = $data['to'] ?? '';
        $fromCode = $pdo->prepare('SELECT code FROM airports WHERE city = :city');
        $fromCode->execute(['city' => $from]);
        $origin = $fromCode->fetchColumn();
        $toCode = $pdo->prepare('SELECT code FROM airports WHERE city = :city');
        $toCode->execute(['city' => $to]);
        $destination = $toCode->fetchColumn();

        $sql = 'SELECT id, flight_number AS number, origin_code, destination_code,
                       aircraft_model AS aircraft, aircraft_image,
                       departure_time AS depart, arrival_time AS arrive,
                       duration, stops, fare AS price, status
                FROM flights';
        $params = [];
        if ($origin && $destination) {
            $sql .= ' WHERE origin_code = :origin AND destination_code = :destination';
            $params = ['origin' => $origin, 'destination' => $destination];
        }
        $sql .= ' ORDER BY departure_time';

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        response(['success' => true, 'flights' => $stmt->fetchAll()]);
    }

    if ($action === 'status') {
        $number = strtoupper(trim((string) ($data['flightNumber'] ?? '')));
        $stmt = $pdo->prepare(
            'SELECT flight_number AS number, origin_code AS origin, destination_code AS destination,
                    departure_time AS depart, arrival_time AS arrive, status
             FROM flights WHERE REPLACE(UPPER(flight_number), \' \', \'\') = :number
             LIMIT 1'
        );
        $stmt->execute(['number' => str_replace(' ', '', $number)]);
        $flight = $stmt->fetch();
        if (!$flight) response(['success' => false, 'message' => 'No flight found.'], 404);
        response(['success' => true, 'flight' => $flight]);
    }

    if ($action === 'register') {
        $name = trim((string) ($data['fullName'] ?? ''));
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $password = (string) ($data['password'] ?? '');
        if (strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 8) {
            response(['success' => false, 'message' => 'Enter valid name, email and password.'], 422);
        }
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email = :email');
        $stmt->execute(['email' => $email]);
        if ($stmt->fetch()) response(['success' => false, 'message' => 'This email is already registered.'], 409);

        $stmt = $pdo->prepare(
            'INSERT INTO users (full_name, email, phone, password_hash) VALUES (:name, :email, :phone, :password)'
        );
        $stmt->execute([
            'name' => $name,
            'email' => $email,
            'phone' => trim((string) ($data['phone'] ?? '')) ?: null,
            'password' => password_hash($password, PASSWORD_DEFAULT),
        ]);
        response(['success' => true, 'message' => 'Account created successfully.']);
    }

    if ($action === 'login') {
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $password = (string) ($data['password'] ?? '');
        $stmt = $pdo->prepare('SELECT id, full_name, email, password_hash, role FROM users WHERE email = :email');
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch();
        if (!$user || !password_verify($password, $user['password_hash'])) {
            response(['success' => false, 'message' => 'Invalid email or password.'], 401);
        }
        $_SESSION['user'] = [
            'id' => (int) $user['id'],
            'name' => $user['full_name'],
            'email' => $user['email'],
            'role' => $user['role'],
        ];
        response(['success' => true, 'user' => $_SESSION['user']]);
    }

    if ($action === 'admin-login') {
        $email = strtolower(trim((string) ($data['email'] ?? '')));
        $password = (string) ($data['password'] ?? '');
        $stmt = $pdo->prepare(
            'SELECT id, full_name, email, password_hash, role FROM users
             WHERE email = :email AND role = \'admin\''
        );
        $stmt->execute(['email' => $email]);
        $admin = $stmt->fetch();
        if (!$admin || !password_verify($password, $admin['password_hash'])) {
            response(['success' => false, 'message' => 'Invalid admin credentials.'], 401);
        }
        $_SESSION['admin'] = ['id' => (int) $admin['id'], 'name' => $admin['full_name'], 'email' => $admin['email']];
        response(['success' => true, 'admin' => $_SESSION['admin']]);
    }

    if ($action === 'create-booking') {
        $flightNumber = trim((string) ($data['flightNumber'] ?? ''));
        $stmt = $pdo->prepare('SELECT id, fare FROM flights WHERE flight_number = :number LIMIT 1');
        $stmt->execute(['number' => $flightNumber]);
        $flight = $stmt->fetch();
        if (!$flight) response(['success' => false, 'message' => 'Flight not found.'], 404);

        $reference = 'EV' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
        $passengerName = trim((string) ($data['passengerName'] ?? ''));
        $passengerEmail = trim((string) ($data['passengerEmail'] ?? ''));
        if ($passengerName === '' || !filter_var($passengerEmail, FILTER_VALIDATE_EMAIL)) {
            response(['success' => false, 'message' => 'Passenger details are required.'], 422);
        }
        $stmt = $pdo->prepare(
            'INSERT INTO bookings
             (reference, flight_id, passenger_name, passenger_email, passenger_phone, seat_numbers,
              baggage_kg, payment_method, total_amount)
             VALUES (:reference, :flight_id, :name, :email, :phone, :seats, :baggage, :payment, :total)'
        );
        $stmt->execute([
            'reference' => $reference,
            'flight_id' => (int) $flight['id'],
            'name' => $passengerName,
            'email' => $passengerEmail,
            'phone' => $data['passengerPhone'] ?: null,
            'seats' => $data['seatNumbers'] ?: null,
            'baggage' => max(0, (int) ($data['baggageKg'] ?? 15)),
            'payment' => $data['paymentMethod'] ?: 'Demo',
            'total' => (float) ($data['totalAmount'] ?? $flight['fare']),
        ]);
        response(['success' => true, 'reference' => $reference]);
    }

    if ($action === 'lookup-booking') {
        $reference = strtoupper(trim((string) ($data['reference'] ?? '')));
        $lastName = strtolower(trim((string) ($data['lastName'] ?? '')));
        $stmt = $pdo->prepare(
            'SELECT b.*, f.flight_number, f.origin_code, f.destination_code,
                    f.departure_time, f.arrival_time
             FROM bookings b
             JOIN flights f ON f.id = b.flight_id
             WHERE UPPER(b.reference) = :reference'
        );
        $stmt->execute(['reference' => $reference]);
        $booking = $stmt->fetch();
        if (!$booking) response(['success' => false, 'message' => 'Booking not found.'], 404);
        $nameParts = preg_split('/\s+/', trim($booking['passenger_name'])) ?: [];
        $actualLastName = strtolower((string) end($nameParts));
        if ($lastName === '' || $actualLastName !== $lastName) {
            response(['success' => false, 'message' => 'Booking not found.'], 404);
        }
        response(['success' => true, 'booking' => $booking]);
    }

    response(['success' => false, 'message' => 'Unknown API action.'], 400);
} catch (Throwable $error) {
    response(['success' => false, 'message' => 'Database operation failed.', 'detail' => $error->getMessage()], 500);
}
