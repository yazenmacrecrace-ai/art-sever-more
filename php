<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

  $name = $_POST['name'];
  $email = $_POST['email'];

  $to = "your@email.com"; // بريدك
  $subject = "حجز جديد!";
  $message = "لديك حجز جديد:\n\nالاسم: $name\nالبريد: $email";

  $headers = "From: noreply@yoursite.com";

  mail($to, $subject, $message, $headers);

  echo "تم الحجز بنجاح!";
}
?>