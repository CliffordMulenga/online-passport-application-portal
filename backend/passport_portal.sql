-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 16, 2026 at 09:52 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `passport_portal`
--

-- --------------------------------------------------------

--
-- Table structure for table `applications`
--

CREATE TABLE `applications` (
  `application_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `age` int(11) NOT NULL,
  `passport_type` enum('32','48') NOT NULL,
  `service_option` enum('standard','express') NOT NULL,
  `surname` varchar(100) NOT NULL,
  `other_names` varchar(150) NOT NULL,
  `dob` date NOT NULL,
  `marital_status` enum('single','married') NOT NULL,
  `occupation` varchar(100) DEFAULT NULL,
  `height` varchar(20) DEFAULT NULL,
  `eye_color` varchar(50) DEFAULT NULL,
  `current_address` varchar(255) NOT NULL,
  `partner_name` varchar(150) DEFAULT NULL,
  `partner_nationality` varchar(100) DEFAULT NULL,
  `national_status` enum('birth','descent','registration') NOT NULL,
  `travel_purpose` varchar(255) NOT NULL,
  `travel_date` date NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` enum('mobile','bank') NOT NULL,
  `mobile_number` varchar(20) DEFAULT NULL,
  `mobile_provider` varchar(50) DEFAULT NULL,
  `bank_name` varchar(100) DEFAULT NULL,
  `account_number` varchar(50) DEFAULT NULL,
  `transaction_id` varchar(50) NOT NULL,
  `payment_success` tinyint(1) DEFAULT 0,
  `passport_number` varchar(50) DEFAULT NULL,
  `status` enum('submitted','under_review','approved','rejected') DEFAULT 'submitted',
  `comments` text DEFAULT NULL,
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `applications`
--

INSERT INTO `applications` (`application_id`, `user_id`, `age`, `passport_type`, `service_option`, `surname`, `other_names`, `dob`, `marital_status`, `occupation`, `height`, `eye_color`, `current_address`, `partner_name`, `partner_nationality`, `national_status`, `travel_purpose`, `travel_date`, `amount`, `payment_method`, `mobile_number`, `mobile_provider`, `bank_name`, `account_number`, `transaction_id`, `payment_success`, `passport_number`, `status`, `comments`, `submitted_at`, `updated_at`) VALUES
(12, 4, 20, '48', 'express', 'Mulenga', 'Clifford', '2024-11-11', 'married', 'none', '9', 'brown', 'hjgjgjhg', 'Idah Daka', 'Zambian', 'birth', 'Work', '2026-02-12', 700.00, 'mobile', '0965771259', 'MTN', '', '', 'TXN-517269', 1, 'ZAM-693aae969d6f9', 'submitted', NULL, '2025-12-11 11:44:22', '2025-12-11 11:44:22'),
(13, 11, 20, '32', 'express', 'ioiioio', 'hjgjgjh', '2026-01-03', 'single', 'gjhjhgh', '9', 'uhyiyiy', 'hjgjgjhg', NULL, NULL, 'birth', 'Vist', '2026-01-25', 500.00, 'mobile', '0965771259', 'MTN', NULL, NULL, 'TXN-984683', 1, 'ZAM-693b1722e443a', 'rejected', 'update your age', '2025-12-11 19:10:26', '2026-01-16 20:47:01'),
(14, 12, 20, '48', 'standard', 'jkhh', 'hjgjgjh', '2000-12-12', 'single', 'gjhjhgh', '9', 'uhyiyiy', 'hjgjgjhg', '', '', 'birth', 'uiyiuyui', '2000-12-12', 500.00, 'mobile', '0965771259', 'Zamtel', '', '', 'TXN-533995', 1, 'ZAM-693b1e4bd8e60', 'rejected', 'Wrong documents', '2025-12-11 19:40:59', '2025-12-13 10:36:57');

-- --------------------------------------------------------

--
-- Table structure for table `application_logs`
--

CREATE TABLE `application_logs` (
  `log_id` int(11) NOT NULL,
  `application_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `action` varchar(50) NOT NULL,
  `details` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `application_logs`
--

INSERT INTO `application_logs` (`log_id`, `application_id`, `user_id`, `action`, `details`, `created_at`) VALUES
(1, 13, 11, 'Blocked', 'Attempted submission while active application exists', '2025-12-13 10:36:39'),
(2, 13, 11, 'Blocked', 'Attempted submission while active application exists', '2025-12-13 10:39:58'),
(3, 13, 11, 'Blocked', 'Attempted submission while active application exists', '2025-12-13 10:40:10'),
(4, 13, 11, 'Blocked', 'Attempted submission while active application exists', '2025-12-13 10:40:18'),
(5, 13, 11, 'Resubmitted', 'Application resubmitted and reset to Submitted', '2025-12-13 10:53:35'),
(6, 13, 11, 'Resubmitted', 'Application resubmitted with updated fields and documents', '2025-12-13 11:06:53'),
(7, 13, 11, 'Resubmitted', 'Application resubmitted with updated fields and documents', '2025-12-13 11:12:43'),
(8, 13, 11, 'Resubmitted', 'Application resubmitted with updated fields and documents', '2025-12-13 11:23:54'),
(9, 13, 11, 'Resubmitted', 'Application resubmitted with updated fields', '2025-12-13 11:31:27'),
(10, 13, 11, 'Resubmitted', 'Application resubmitted with updated fields', '2025-12-13 12:29:04'),
(11, 13, 11, 'Resubmitted', 'Application resubmitted with updated fields', '2026-01-16 20:37:15');

-- --------------------------------------------------------

--
-- Table structure for table `documents`
--

CREATE TABLE `documents` (
  `id` int(11) NOT NULL,
  `application_id` int(11) NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `file_path` varchar(500) NOT NULL,
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `documents`
--

INSERT INTO `documents` (`id`, `application_id`, `file_name`, `file_path`, `uploaded_at`) VALUES
(1, 12, '1765453462_Dashboard.pdf', '/uploads/1765453462_Dashboard.pdf', '2025-12-11 11:44:22'),
(2, 12, '1765453462_Dashboard.pdf', '/uploads/1765453462_Dashboard.pdf', '2025-12-11 11:44:22'),
(3, 12, '1765453462_Dashboard.pdf', '/uploads/1765453462_Dashboard.pdf', '2025-12-11 11:44:22'),
(7, 14, '1765482059_inovice-A005.pdf', 'uploads/1765482059_inovice-A005.pdf', '2025-12-11 19:40:59'),
(8, 14, '1765482059_Technical Analysis.pdf', 'uploads/1765482059_Technical Analysis.pdf', '2025-12-11 19:40:59'),
(9, 14, '1765482060_SUMMARY OF THE HOURS WORKED.pdf', 'uploads/1765482060_SUMMARY OF THE HOURS WORKED.pdf', '2025-12-11 19:41:00'),
(41, 13, '1768595835_0_Master CV.pdf', 'uploads/1768595835_0_Master CV.pdf', '2026-01-16 20:37:15');

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

CREATE TABLE `password_resets` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `token_hash` varchar(255) NOT NULL,
  `expires_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `status_updates`
--

CREATE TABLE `status_updates` (
  `id` int(11) NOT NULL,
  `application_id` int(11) NOT NULL,
  `status` enum('submitted','under_review','approved','rejected') NOT NULL,
  `updated_by` int(11) NOT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `full_name`, `email`, `password`, `phone`, `role`, `created_at`) VALUES
(1, 'Clifford Mulenga', 'clifford@example.com', '$2y$10$abGN0SVXzF/Xm6940w.4bONbYEgpjzIgpk64lm9UGh8gcwlraZB5W', NULL, 'user', '2025-11-20 23:10:38'),
(2, 'admin', 'admin@example.com', '$2y$10$w4BdXBMrIS2LQPuDkrCSbOnJg/WSzkzi78b1KO88bGMpurwV/uyb6', NULL, 'admin', '2025-11-20 23:25:41'),
(3, 'Joe', 'joe@example.com', '$2y$10$YHgAsQMOsUX2qzCUcax33eR7rErw5CKFlbsNttWtcViufVHRYgilq', NULL, 'user', '2025-11-21 00:18:55'),
(4, 'Applicant', 'Applicant@example.com', '$2y$10$ggQG1Jj3ueyGUIVv.2BAc.P/xYolV82e/r5zS.T71V1QeByik1h9q', NULL, 'user', '2025-12-07 11:20:48'),
(9, 'System Admin', 'adminsys@example.com', '$2y$10$YIF12gIW7Eza7w3w/nlEguM1H539SmptFqXEZy5DY61fcNDZ9SffG', NULL, 'admin', '2025-12-07 11:32:11'),
(11, 'Applicant2', 'Applicant2@example.com', '$2y$10$hjCK9p4.ZNG.XAqCevkc5.pz3g66dDmYotbmY8RY/NTXj3H6tepxa', NULL, 'user', '2025-12-11 18:47:34'),
(12, 'Applicant3', 'Applicant3@example.com', '$2y$10$5mLKOJcRQcFG44b4U3.vZ.XizPSDiI5x3vvD.X9tcNaMLmtmJiUxK', NULL, 'user', '2025-12-11 19:39:22');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `applications`
--
ALTER TABLE `applications`
  ADD PRIMARY KEY (`application_id`),
  ADD UNIQUE KEY `passport_number` (`passport_number`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `application_logs`
--
ALTER TABLE `application_logs`
  ADD PRIMARY KEY (`log_id`),
  ADD KEY `fk_application_logs_application` (`application_id`),
  ADD KEY `fk_application_logs_user` (`user_id`);

--
-- Indexes for table `documents`
--
ALTER TABLE `documents`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_application` (`application_id`);

--
-- Indexes for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `status_updates`
--
ALTER TABLE `status_updates`
  ADD PRIMARY KEY (`id`),
  ADD KEY `application_id` (`application_id`),
  ADD KEY `updated_by` (`updated_by`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `applications`
--
ALTER TABLE `applications`
  MODIFY `application_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `application_logs`
--
ALTER TABLE `application_logs`
  MODIFY `log_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `documents`
--
ALTER TABLE `documents`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `password_resets`
--
ALTER TABLE `password_resets`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `status_updates`
--
ALTER TABLE `status_updates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `applications`
--
ALTER TABLE `applications`
  ADD CONSTRAINT `applications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `application_logs`
--
ALTER TABLE `application_logs`
  ADD CONSTRAINT `fk_application_logs_application` FOREIGN KEY (`application_id`) REFERENCES `applications` (`application_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_application_logs_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `documents`
--
ALTER TABLE `documents`
  ADD CONSTRAINT `fk_application` FOREIGN KEY (`application_id`) REFERENCES `applications` (`application_id`) ON DELETE CASCADE;

--
-- Constraints for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD CONSTRAINT `password_resets_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `status_updates`
--
ALTER TABLE `status_updates`
  ADD CONSTRAINT `status_updates_ibfk_1` FOREIGN KEY (`application_id`) REFERENCES `applications` (`application_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `status_updates_ibfk_2` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
