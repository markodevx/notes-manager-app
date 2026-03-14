CREATE TABLE settings (
    id BIGSERIAL PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value VARCHAR(255) NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_users_role
        CHECK (role IN ('USER', 'ADMIN'))
);

CREATE TABLE notes (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(120) NOT NULL,
    description TEXT NOT NULL,
    color VARCHAR(30) NOT NULL,
    priority VARCHAR(20),
    date_from DATE,
    date_to DATE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_notes_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

    CONSTRAINT chk_notes_priority
        CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH') OR priority IS NULL),

    CONSTRAINT chk_notes_dates
        CHECK (
            (date_from IS NULL AND date_to IS NULL)
            OR
            (date_from IS NOT NULL AND date_to IS NOT NULL AND date_to >= date_from)
        )
);

CREATE TABLE activity_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    note_id BIGINT,
    action VARCHAR(50) NOT NULL,
    details VARCHAR(255),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_activity_logs_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

    CONSTRAINT fk_activity_logs_note
        FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE SET NULL
);

CREATE INDEX idx_settings_key ON settings(setting_key);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_role ON users(role);

CREATE INDEX idx_notes_user_id ON notes(user_id);
CREATE INDEX idx_notes_created_at ON notes(created_at);
CREATE INDEX idx_notes_updated_at ON notes(updated_at);

CREATE INDEX idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_note_id ON activity_logs(note_id);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at);

INSERT INTO settings (setting_key, setting_value, description) VALUES
('app_name', 'Notes Manager', 'Public application name'),
('registration_enabled', 'true', 'Controls whether new users can register'),
('default_notes_page_size', '9', 'Default number of notes shown per page'),
('max_notes_page_size', '100', 'Maximum allowed notes page size'),
('welcome_heading', 'Welcome to Notes Manager', 'Main heading shown on the landing page'),
('welcome_subheading', 'Register or log in to start saving your ideas', 'Landing page subheading'),
('max_note_title_length', '120', 'Maximum note title length'),
('max_note_description_length', '5000', 'Maximum note description length');