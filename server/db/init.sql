-- HauntHub Database Schema
-- PostgreSQL 15+

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- USERS TABLE
-- ============================================================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);

-- ============================================================================
-- USER STATS TABLE
-- ============================================================================

CREATE TABLE user_stats (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    soul_points INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    experience_points INTEGER DEFAULT 0,
    total_challenges_completed INTEGER DEFAULT 0,
    total_time_spent INTEGER DEFAULT 0,
    accuracy DECIMAL(5,2) DEFAULT 100.00,
    streak INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_stats_soul_points ON user_stats(soul_points DESC);
CREATE INDEX idx_user_stats_level ON user_stats(level DESC);

-- ============================================================================
-- ROOMS TABLE
-- ============================================================================

CREATE TABLE rooms (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    difficulty VARCHAR(20) NOT NULL,
    required_level INTEGER DEFAULT 1,
    min_soul_points INTEGER DEFAULT 0,
    reward_soul_points INTEGER DEFAULT 0,
    reward_experience_points INTEGER DEFAULT 0,
    challenge_count INTEGER DEFAULT 0,
    estimated_time INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default rooms
INSERT INTO rooms (id, name, description, difficulty, required_level, min_soul_points, reward_soul_points, reward_experience_points, challenge_count, estimated_time) VALUES
('entrance', '🏚️ Haunted Entrance', 'Welcome to HauntHub', 'beginner', 1, 0, 0, 0, 0, 0),
('phishing-parlor', '🎣 Phishing Parlor', 'Detect malicious emails', 'beginner', 1, 0, 100, 500, 10, 15),
('anomaly-attic', '👁️ Anomaly Attic', 'Spot network anomalies', 'intermediate', 2, 50, 200, 800, 8, 20),
('password-crypt', '🔐 Password Crypt', 'Crack weak passwords', 'intermediate', 3, 0, 150, 700, 12, 25),
('network-dungeon', '🕸️ Network Dungeon', 'Analyze packet captures', 'advanced', 4, 200, 300, 1200, 15, 30),
('social-engineering-chamber', '🎭 Social Engineering Chamber', 'Resist manipulation', 'advanced', 5, 0, 250, 1000, 10, 20),
('crypto-vault', '🔮 Cryptography Vault', 'Decrypt ciphers', 'expert', 6, 400, 400, 1500, 20, 40),
('web-security-lab', '🧪 Web Security Lab', 'Exploit web vulnerabilities', 'expert', 7, 0, 350, 1400, 25, 45),
('wireless-tower', '📡 Wireless Tower', 'Secure wireless networks', 'expert', 8, 600, 450, 1600, 18, 35),
('redteam-arena', '⚔️ Red Team Arena', 'Full penetration testing', 'expert', 10, 1000, 1000, 3000, 30, 60);

-- ============================================================================
-- USER ROOMS TABLE (Progress)
-- ============================================================================

CREATE TABLE user_rooms (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    room_id VARCHAR(50) REFERENCES rooms(id) ON DELETE CASCADE,
    unlocked BOOLEAN DEFAULT false,
    visited BOOLEAN DEFAULT false,
    completion_percentage DECIMAL(5,2) DEFAULT 0.00,
    unlocked_at TIMESTAMP,
    first_visited_at TIMESTAMP,
    last_visited_at TIMESTAMP,
    PRIMARY KEY (user_id, room_id)
);

CREATE INDEX idx_user_rooms_user ON user_rooms(user_id);
CREATE INDEX idx_user_rooms_completion ON user_rooms(completion_percentage DESC);

-- ============================================================================
-- CHALLENGES TABLE
-- ============================================================================

CREATE TABLE challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    room_id VARCHAR(50) REFERENCES rooms(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    points INTEGER DEFAULT 100,
    time_limit INTEGER,
    data JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX idx_challenges_room ON challenges(room_id);
CREATE INDEX idx_challenges_type ON challenges(type);
CREATE INDEX idx_challenges_difficulty ON challenges(difficulty);

-- ============================================================================
-- USER CHALLENGE PROGRESS TABLE
-- ============================================================================

CREATE TABLE user_challenge_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    challenge_id UUID REFERENCES challenges(id) ON DELETE CASCADE,
    room_id VARCHAR(50) REFERENCES rooms(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT false,
    score INTEGER DEFAULT 0,
    attempts INTEGER DEFAULT 0,
    time_spent INTEGER DEFAULT 0,
    hints_used INTEGER DEFAULT 0,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, challenge_id)
);

CREATE INDEX idx_user_progress_user ON user_challenge_progress(user_id);
CREATE INDEX idx_user_progress_challenge ON user_challenge_progress(challenge_id);
CREATE INDEX idx_user_progress_completed ON user_challenge_progress(completed, completed_at DESC);

-- ============================================================================
-- INVENTORY TABLE
-- ============================================================================

CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    item_id VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    acquired_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, item_id)
);

CREATE INDEX idx_inventory_user ON inventory(user_id);

-- ============================================================================
-- ACHIEVEMENTS TABLE
-- ============================================================================

CREATE TABLE achievements (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    requirement JSONB,
    reward_soul_points INTEGER DEFAULT 0,
    reward_experience_points INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_achievements (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    achievement_id VARCHAR(100) REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, achievement_id)
);

CREATE INDEX idx_user_achievements_user ON user_achievements(user_id);

-- ============================================================================
-- LEADERBOARD VIEW
-- ============================================================================

CREATE OR REPLACE VIEW leaderboard AS
SELECT 
    u.id,
    u.username,
    us.soul_points,
    us.level,
    us.experience_points,
    us.total_challenges_completed,
    us.accuracy,
    us.streak,
    RANK() OVER (ORDER BY us.soul_points DESC) as rank
FROM users u
JOIN user_stats us ON u.id = us.user_id
WHERE u.is_active = true
ORDER BY us.soul_points DESC;

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_stats_updated_at BEFORE UPDATE ON user_stats
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_challenge_progress_updated_at BEFORE UPDATE ON user_challenge_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Initialize user stats on user creation
CREATE OR REPLACE FUNCTION initialize_user_stats()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO user_stats (user_id) VALUES (NEW.id);
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER create_user_stats AFTER INSERT ON users
    FOR EACH ROW EXECUTE FUNCTION initialize_user_stats();

-- Unlock entrance room for new users
CREATE OR REPLACE FUNCTION unlock_entrance_room()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO user_rooms (user_id, room_id, unlocked, unlocked_at)
    VALUES (NEW.id, 'entrance', true, CURRENT_TIMESTAMP);
    
    INSERT INTO user_rooms (user_id, room_id, unlocked, unlocked_at)
    VALUES (NEW.id, 'phishing-parlor', true, CURRENT_TIMESTAMP);
    
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER unlock_starter_rooms AFTER INSERT ON users
    FOR EACH ROW EXECUTE FUNCTION unlock_entrance_room();

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX idx_user_challenge_progress_user_room ON user_challenge_progress(user_id, room_id);
CREATE INDEX idx_user_challenge_progress_score ON user_challenge_progress(score DESC);
CREATE INDEX idx_challenges_created_at ON challenges(created_at DESC);

-- ============================================================================
-- COMMENTS
-- ============================================================================

COMMENT ON TABLE users IS 'User accounts and authentication';
COMMENT ON TABLE user_stats IS 'User game statistics and progress';
COMMENT ON TABLE rooms IS 'Mansion rooms configuration';
COMMENT ON TABLE user_rooms IS 'User progress in each room';
COMMENT ON TABLE challenges IS 'Generated challenges';
COMMENT ON TABLE user_challenge_progress IS 'User attempts and completions';
COMMENT ON TABLE inventory IS 'User collected items';
COMMENT ON TABLE achievements IS 'Available achievements';
COMMENT ON TABLE user_achievements IS 'User unlocked achievements';
