<?php

declare(strict_types=1);

require_once __DIR__ . '/config.php';

$pdo = db();
$sql = file_get_contents(__DIR__ . '/schema.sql');
if ($sql === false) {
    exit("Could not read schema.sql\n");
}

foreach (preg_split('/;\s*(?:\r?\n|$)/', $sql) ?: [] as $statement) {
    $statement = trim($statement);
    if ($statement !== '') {
        $pdo->exec($statement);
    }
}

$pdo->exec(
    'DELETE duplicate FROM flights AS duplicate
     JOIN flights AS original
       ON original.flight_number = duplicate.flight_number
      AND original.id < duplicate.id'
);

$adminEmail = 'admin@everestairline.demo';
$stmt = $pdo->prepare('SELECT id FROM users WHERE email = :email');
$stmt->execute(['email' => $adminEmail]);
if (!$stmt->fetch()) {
    $stmt = $pdo->prepare(
        'INSERT INTO users (full_name, email, password_hash, role) VALUES (:name, :email, :password, \'admin\')'
    );
    $stmt->execute([
        'name' => 'Everest Administrator',
        'email' => $adminEmail,
        'password' => password_hash('Everest@123', PASSWORD_DEFAULT),
    ]);
}

$stmt = $pdo->prepare('SELECT password_hash FROM users WHERE email = :email');
$stmt->execute(['email' => $adminEmail]);
$hash = (string) $stmt->fetchColumn();
if (!$hash || !password_verify('Everest@123', $hash)) {
    exit("Admin credentials could not be initialized.\n");
}

echo "EverestAirline database schema is ready.\n";
