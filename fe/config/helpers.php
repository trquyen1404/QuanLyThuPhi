<?php
/**
 * Helper Functions - Các hàm tiện ích dành cho Frontend
 */

function clean_input($data)
{
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

function format_currency($amount)
{
    return number_format($amount, 0, ',', '.') . ' đ';
}

function format_date($date, $format = 'd/m/Y')
{
    if (empty($date)) return '';
    return date($format, strtotime($date));
}

function format_datetime($date, $format = 'd/m/Y H:i:s')
{
    if (empty($date)) return '';
    return date($format, strtotime($date));
}

function generate_code($prefix, $length = 6)
{
    $timestamp = time();
    $random = str_pad(rand(0, 999999), $length, '0', STR_PAD_LEFT);
    return $prefix . date('Ymd') . $random;
}

function check_permission($allowed_roles = [])
{
    if (!isset($_SESSION['user_id']) || empty($_SESSION['api_token'])) {
        header('Location: /QuanLyThuPhi/fe/index.php?action=login');
        exit();
    }

    $user_role = $_SESSION['role_name'] ?? $_SESSION['role'] ?? '';

    if (!empty($allowed_roles) && !in_array($user_role, $allowed_roles)) {
        header('Location: /QuanLyThuPhi/fe/index.php?action=dashboard&error=no_permission');
        exit();
    }

    return true;
}

function set_flash($key, $message, $type = 'success')
{
    $_SESSION['flash'][$key] = [
        'message' => $message,
        'type' => $type
    ];
}

function get_flash($key)
{
    if (isset($_SESSION['flash'][$key])) {
        $flash = $_SESSION['flash'][$key];
        unset($_SESSION['flash'][$key]);
        return $flash;
    }
    return null;
}

function paginate($total_records, $per_page = 10, $current_page = 1)
{
    $total_pages = ceil($total_records / $per_page);
    $offset = ($current_page - 1) * $per_page;

    return [
        'total_records' => $total_records,
        'per_page' => $per_page,
        'current_page' => $current_page,
        'total_pages' => $total_pages,
        'offset' => $offset,
        'has_prev' => $current_page > 1,
        'has_next' => $current_page < $total_pages
    ];
}
