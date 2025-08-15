-- Living Justice Tracker Database Schema
-- Initial setup for incident tracking and ritual integration

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rituals table for spiritual practice categorization
CREATE TABLE IF NOT EXISTS rituals (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    color VARCHAR(7) DEFAULT '#6366f1', -- Hex color for UI
    icon VARCHAR(50), -- Icon identifier
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Incidents table for core tracking functionality
CREATE TABLE IF NOT EXISTS incidents (
    id SERIAL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    location VARCHAR(255),
    incident_date TIMESTAMP,
    ritual_id INTEGER REFERENCES rituals(id),
    media_urls TEXT[], -- Array of uploaded file URLs
    tags TEXT[], -- Additional categorization tags
    status VARCHAR(50) DEFAULT 'active', -- active, resolved, archived
    created_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Media uploads table for file management
CREATE TABLE IF NOT EXISTS media_uploads (
    id SERIAL PRIMARY KEY,
    incident_id INTEGER REFERENCES incidents(id),
    file_url VARCHAR(500) NOT NULL,
    file_type VARCHAR(100), -- image, document, sigil, altar_card
    file_name VARCHAR(255),
    file_size INTEGER,
    uploaded_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_incidents_created_at ON incidents(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_incidents_ritual_id ON incidents(ritual_id);
CREATE INDEX IF NOT EXISTS idx_incidents_status ON incidents(status);
CREATE INDEX IF NOT EXISTS idx_media_uploads_incident_id ON media_uploads(incident_id);

-- Insert default admin user (password will be set via environment)
INSERT INTO users (email, name, is_admin) 
VALUES ('azizaokoro518@gmail.com', 'Aziza Okoro', TRUE)
ON CONFLICT (email) DO NOTHING;

-- Insert default ritual categories
INSERT INTO rituals (name, description, color, icon) VALUES
('Protection Ritual', 'Spiritual protection and shielding practices', '#ef4444', 'shield'),
('Healing Circle', 'Community healing and restoration ceremonies', '#10b981', 'heart'),
('Justice Invocation', 'Calling forth justice and accountability', '#8b5cf6', 'scales'),
('Ancestor Honoring', 'Connecting with ancestral wisdom and guidance', '#f59e0b', 'users'),
('Cleansing Ceremony', 'Purification and energy clearing rituals', '#06b6d4', 'droplets')
ON CONFLICT DO NOTHING;
