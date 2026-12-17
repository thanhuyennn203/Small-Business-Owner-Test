-- Disable foreign key checks for INSERT
SET FOREIGN_KEY_CHECKS = 0;

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`)
VALUES
  (1, 'Sarah', 'sarah@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'owner', '2026-01-01T08:00:00');
INSERT INTO `categories` (`id`, `name`)
VALUES
  (1, 'Coffee'),
  (2, 'Dairy'),
  (3, 'Tea & Powder'),
  (4, 'Syrup & Sweeteners'),
  (5, 'Packaging');
INSERT INTO `ingredients` (`id`, `name`, `category_id`, `quantity`, `unit`, `minimum_stock`, `is_deleted`, `created_at`, `updated_at`)
VALUES
  (1, 'Coffee Beans', 1, 10, 'kg', 3, FALSE, '2026-01-02T09:00:00', '2026-01-06T17:00:00'),
  (2, 'Fresh Milk', 2, 5, 'liters', 10, FALSE, '2026-01-02T09:05:00', '2026-01-06T17:10:00'),
  (3, 'Matcha Powder', 3, 2, 'kg', 3, FALSE, '2026-01-02T09:10:00', '2026-01-06T17:20:00'),
  (4, 'Vanilla Syrup', 4, 5, 'bottles', 2, FALSE, '2026-01-02T09:15:00', '2026-01-05T16:00:00'),
  (5, 'Sugar', 4, 20, 'kg', 5, FALSE, '2026-01-02T09:20:00', '2026-01-05T16:30:00'),
  (6, 'Paper Cups', 5, 800, 'pcs', 200, FALSE, '2026-01-02T09:25:00', '2026-01-06T17:30:00'),
  (7, 'Caramel Syrup', 4, 0, 'bottles', 2, TRUE, '2026-01-02T09:30:00', '2026-01-07T10:00:00');
INSERT INTO `stock_transactions` (`id`, `ingredient_id`, `user_id`, `type`, `quantity`, `note`, `created_at`)
VALUES
  (1, 1, 1, 'IN', 15, 'Delivery from Supplier A', '2026-01-03T08:30:00'),
  (2, 1, 1, 'OUT', 5, 'Used during the week', '2026-01-06T17:00:00'),
  (3, 2, 1, 'IN', 20, 'Delivery from Dairy Farm', '2026-01-03T08:35:00'),
  (4, 2, 1, 'OUT', 15, 'Used during the week', '2026-01-06T17:10:00'),
  (5, 3, 1, 'IN', 5, 'Delivery from Supplier B', '2026-01-03T08:40:00'),
  (6, 3, 1, 'OUT', 3, 'Used during the week', '2026-01-06T17:20:00'),
  (7, 4, 1, 'IN', 6, 'Delivery from Supplier B', '2026-01-03T08:45:00'),
  (8, 4, 1, 'OUT', 1, 'Bottle broken', '2026-01-05T16:00:00'),
  (9, 5, 1, 'IN', 25, 'Delivery from Supplier A', '2026-01-03T08:50:00'),
  (10, 5, 1, 'OUT', 5, 'Used during the week', '2026-01-05T16:30:00'),
  (11, 6, 1, 'IN', 1000, 'Bulk order of cups', '2026-01-03T08:55:00'),
  (12, 6, 1, 'OUT', 200, 'Used during the week', '2026-01-06T17:30:00'),
  (13, 7, 1, 'IN', 4, 'Delivery from Supplier B', '2026-01-03T09:00:00'),
  (14, 7, 1, 'OUT', 4, 'Discontinued, removed from menu', '2026-01-07T10:00:00');

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;