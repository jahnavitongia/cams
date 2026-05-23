USE cams_db;

INSERT IGNORE INTO roles (id, name) VALUES
  (1, 'ROLE_ADMIN'),
  (2, 'ROLE_EMPLOYEE');

-- Passwords are seeded automatically by the Spring Boot app using BCrypt.
-- Demo accounts after application startup:
-- admin@cams.com / admin123
-- employee@cams.com / employee123

INSERT IGNORE INTO assets (asset_name, asset_type, brand, serial_number, purchase_date, warranty_expiry, status) VALUES
  ('MacBook Pro 14', 'Laptop', 'Apple', 'MBP-2026-001', '2025-11-01', '2028-11-01', 'AVAILABLE'),
  ('ThinkPad T14', 'Laptop', 'Lenovo', 'T14-2026-045', '2025-10-15', '2028-10-15', 'AVAILABLE'),
  ('UltraSharp 27', 'Monitor', 'Dell', 'DEL-MON-883', '2025-07-20', '2028-07-20', 'MAINTENANCE'),
  ('Adobe Creative Cloud', 'Software License', 'Adobe', 'ADB-CC-9912', '2026-01-01', '2027-01-01', 'AVAILABLE'),
  ('Access Card', 'ID Card', 'HID', 'CARD-2044', '2026-02-01', '2028-02-01', 'AVAILABLE'),
  ('Latitude 7440', 'Laptop', 'Dell', 'LAT-7440-112', '2025-06-10', '2028-06-10', 'AVAILABLE'),
  ('EliteBook 840', 'Laptop', 'HP', 'ELT-840-229', '2025-08-19', '2028-08-19', 'AVAILABLE'),
  ('Surface Laptop 6', 'Laptop', 'Microsoft', 'SUR-L6-087', '2026-03-11', '2029-03-11', 'AVAILABLE'),
  ('ThinkVision P27h', 'Monitor', 'Lenovo', 'TVP27-503', '2025-09-30', '2028-09-30', 'ASSIGNED'),
  ('LG 4K 32UN650', 'Monitor', 'LG', 'LG4K-32-442', '2025-12-04', '2028-12-04', 'AVAILABLE'),
  ('VPN Pro License', 'Software License', 'Cisco', 'VPN-7001', '2026-01-15', '2027-01-15', 'AVAILABLE'),
  ('Figma Enterprise', 'Software License', 'Figma', 'FGM-ENT-552', '2025-11-22', '2026-11-22', 'AVAILABLE'),
  ('Jira Premium Seat', 'Software License', 'Atlassian', 'JIRA-PRM-909', '2026-02-01', '2027-02-01', 'AVAILABLE'),
  ('Security Badge', 'ID Card', 'HID', 'BADGE-3321', '2025-07-07', '2027-07-07', 'ASSIGNED'),
  ('Visitor Smart Card', 'ID Card', 'Honeywell', 'VIS-9088', '2026-04-10', '2028-04-10', 'AVAILABLE'),
  ('MX Master 3S', 'Peripheral', 'Logitech', 'LOG-MX3S-173', '2025-10-01', '2027-10-01', 'AVAILABLE'),
  ('Poly Voyager 5200', 'Peripheral', 'Poly', 'PLY-V5200-615', '2025-09-14', '2027-09-14', 'MAINTENANCE'),
  ('iPad Air 11', 'Tablet', 'Apple', 'IPD-A11-451', '2026-03-08', '2028-03-08', 'AVAILABLE'),
  ('Galaxy Tab S9', 'Tablet', 'Samsung', 'GTS9-292', '2026-02-27', '2028-02-27', 'AVAILABLE');
