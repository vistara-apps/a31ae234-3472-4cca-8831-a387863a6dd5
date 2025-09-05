-- Pocket Ally Database Schema for Supabase
-- This file contains all the necessary tables and configurations for the Pocket Ally application

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    auth_provider TEXT NOT NULL DEFAULT 'privy',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    subscription_status TEXT CHECK (subscription_status IN ('free', 'pro')) DEFAULT 'free',
    selected_state TEXT DEFAULT 'California',
    email TEXT,
    name TEXT,
    avatar_url TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- KYR Guides table
CREATE TABLE IF NOT EXISTS kyr_guides (
    guide_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    state_specific TEXT,
    is_premium BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- State Law Summaries table
CREATE TABLE IF NOT EXISTS state_law_summaries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    state TEXT NOT NULL,
    summary TEXT NOT NULL,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    category TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(state, category)
);

-- Interaction Logs table
CREATE TABLE IF NOT EXISTS interaction_logs (
    log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    location TEXT NOT NULL,
    recording_url TEXT,
    notes TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Scripts table
CREATE TABLE IF NOT EXISTS scripts (
    script_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    language TEXT NOT NULL DEFAULT 'en',
    scenario TEXT NOT NULL,
    text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_premium BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shareable Cards table
CREATE TABLE IF NOT EXISTS shareable_cards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    state TEXT NOT NULL,
    category TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    image_url TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_subscription_status ON users(subscription_status);
CREATE INDEX IF NOT EXISTS idx_kyr_guides_category ON kyr_guides(category);
CREATE INDEX IF NOT EXISTS idx_kyr_guides_state_specific ON kyr_guides(state_specific);
CREATE INDEX IF NOT EXISTS idx_kyr_guides_is_premium ON kyr_guides(is_premium);
CREATE INDEX IF NOT EXISTS idx_state_law_summaries_state ON state_law_summaries(state);
CREATE INDEX IF NOT EXISTS idx_interaction_logs_user_id ON interaction_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_interaction_logs_timestamp ON interaction_logs(timestamp);
CREATE INDEX IF NOT EXISTS idx_scripts_language ON scripts(language);
CREATE INDEX IF NOT EXISTS idx_scripts_scenario ON scripts(scenario);
CREATE INDEX IF NOT EXISTS idx_scripts_is_premium ON scripts(is_premium);
CREATE INDEX IF NOT EXISTS idx_shareable_cards_user_id ON shareable_cards(user_id);
CREATE INDEX IF NOT EXISTS idx_shareable_cards_state ON shareable_cards(state);
CREATE INDEX IF NOT EXISTS idx_shareable_cards_category ON shareable_cards(category);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_kyr_guides_updated_at BEFORE UPDATE ON kyr_guides FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_scripts_updated_at BEFORE UPDATE ON scripts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_shareable_cards_updated_at BEFORE UPDATE ON shareable_cards FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE interaction_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE shareable_cards ENABLE ROW LEVEL SECURITY;

-- Users can only see and update their own data
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid()::text = user_id::text);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid()::text = user_id::text);

-- Users can only see their own interaction logs
CREATE POLICY "Users can view own interaction logs" ON interaction_logs FOR SELECT USING (auth.uid()::text = user_id::text);
CREATE POLICY "Users can insert own interaction logs" ON interaction_logs FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);
CREATE POLICY "Users can update own interaction logs" ON interaction_logs FOR UPDATE USING (auth.uid()::text = user_id::text);
CREATE POLICY "Users can delete own interaction logs" ON interaction_logs FOR DELETE USING (auth.uid()::text = user_id::text);

-- Users can only see their own shareable cards
CREATE POLICY "Users can view own shareable cards" ON shareable_cards FOR SELECT USING (auth.uid()::text = user_id::text);
CREATE POLICY "Users can insert own shareable cards" ON shareable_cards FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);
CREATE POLICY "Users can update own shareable cards" ON shareable_cards FOR UPDATE USING (auth.uid()::text = user_id::text);
CREATE POLICY "Users can delete own shareable cards" ON shareable_cards FOR DELETE USING (auth.uid()::text = user_id::text);

-- Public read access for guides, scripts, and state law summaries
CREATE POLICY "Anyone can view guides" ON kyr_guides FOR SELECT USING (true);
CREATE POLICY "Anyone can view scripts" ON scripts FOR SELECT USING (true);
CREATE POLICY "Anyone can view state law summaries" ON state_law_summaries FOR SELECT USING (true);

-- Insert sample data
INSERT INTO kyr_guides (title, content, category, is_premium) VALUES
('Traffic Stop Rights', 'During a traffic stop, you have the right to remain silent and the right to refuse searches of your vehicle without a warrant. You should keep your hands visible, provide required documents when asked, and clearly state if you do not consent to searches.', 'Traffic Stops', false),
('Search and Seizure Protection', 'Police need probable cause or a warrant to search your person or property. You can clearly state "I do not consent to searches." This does not guarantee they won''t search, but it protects your legal rights.', 'Searches', false),
('Arrest Procedures and Rights', 'If arrested, you have the right to remain silent, the right to an attorney, and the right to a phone call. Invoke these rights clearly and immediately. Do not resist arrest physically, even if you believe it is unlawful.', 'Arrests', false),
('Public Interaction Guidelines', 'In public spaces, you generally have the right to observe and record police activity from a reasonable distance. Do not interfere with police work, but you can exercise your First Amendment rights.', 'Public Interactions', false),
('Home Visit Rights', 'Police generally need a warrant to enter your home. You do not have to let them in without a warrant unless there are exigent circumstances. You can speak to them through the door and ask to see the warrant.', 'Home Visits', true),
('Workplace Rights During Police Interactions', 'At your workplace, your rights may be different depending on whether it''s public or private property. Know your company policies and understand that your employer may have different rules.', 'Workplace Rights', true);

INSERT INTO scripts (language, scenario, text, is_premium) VALUES
('en', 'Traffic Stop', 'I am exercising my right to remain silent. I do not consent to any searches. Am I free to go?', false),
('es', 'Traffic Stop', 'Estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Puedo irme?', false),
('en', 'Search Request', 'I do not consent to any searches of my person, belongings, or vehicle. I am exercising my Fourth Amendment rights.', false),
('es', 'Search Request', 'No consiento ningún registro de mi persona, pertenencias o vehículo. Estoy ejerciendo mis derechos de la Cuarta Enmienda.', false),
('en', 'Arrest Situation', 'I am invoking my right to remain silent and my right to an attorney. I will not answer any questions without my lawyer present.', true),
('es', 'Arrest Situation', 'Estoy invocando mi derecho a permanecer en silencio y mi derecho a un abogado. No responderé ninguna pregunta sin mi abogado presente.', true);

INSERT INTO state_law_summaries (state, summary, category) VALUES
('California', 'California has strong privacy protections and specific laws regarding police interactions. The state requires officers to inform you of your rights during certain interactions and has specific rules about vehicle searches and detention.', 'General Rights'),
('Texas', 'Texas law emphasizes property rights and self-defense. The state has specific provisions for interactions on private property and different rules for rural vs. urban encounters with law enforcement.', 'General Rights'),
('New York', 'New York has comprehensive civil rights protections and specific procedures for police interactions in urban environments. The state has detailed guidelines for stop-and-frisk procedures and public recording rights.', 'General Rights'),
('Florida', 'Florida law includes strong sunshine laws for government transparency and specific protections for recording police activities. The state has unique provisions for interactions in public spaces and during traffic stops.', 'General Rights');

-- Create a function to get user statistics
CREATE OR REPLACE FUNCTION get_user_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'interaction_logs_count', (SELECT COUNT(*) FROM interaction_logs WHERE user_id = user_uuid),
        'shareable_cards_count', (SELECT COUNT(*) FROM shareable_cards WHERE user_id = user_uuid),
        'member_since', (SELECT created_at FROM users WHERE user_id = user_uuid),
        'subscription_status', (SELECT subscription_status FROM users WHERE user_id = user_uuid)
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a function to search content
CREATE OR REPLACE FUNCTION search_content(search_query TEXT, content_type TEXT DEFAULT 'all')
RETURNS JSON AS $$
DECLARE
    guides_result JSON;
    scripts_result JSON;
    result JSON;
BEGIN
    -- Search guides
    IF content_type = 'all' OR content_type = 'guides' THEN
        SELECT json_agg(row_to_json(g)) INTO guides_result
        FROM (
            SELECT * FROM kyr_guides 
            WHERE title ILIKE '%' || search_query || '%' 
               OR content ILIKE '%' || search_query || '%'
               OR category ILIKE '%' || search_query || '%'
            ORDER BY created_at DESC
            LIMIT 10
        ) g;
    END IF;
    
    -- Search scripts
    IF content_type = 'all' OR content_type = 'scripts' THEN
        SELECT json_agg(row_to_json(s)) INTO scripts_result
        FROM (
            SELECT * FROM scripts 
            WHERE scenario ILIKE '%' || search_query || '%' 
               OR text ILIKE '%' || search_query || '%'
            ORDER BY created_at DESC
            LIMIT 10
        ) s;
    END IF;
    
    SELECT json_build_object(
        'guides', COALESCE(guides_result, '[]'::json),
        'scripts', COALESCE(scripts_result, '[]'::json)
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;

-- Comments for documentation
COMMENT ON TABLE users IS 'User profiles and account information';
COMMENT ON TABLE kyr_guides IS 'Know Your Rights guides and educational content';
COMMENT ON TABLE state_law_summaries IS 'State-specific legal information and summaries';
COMMENT ON TABLE interaction_logs IS 'User interaction logs with law enforcement';
COMMENT ON TABLE scripts IS 'Pre-written scripts for various scenarios';
COMMENT ON TABLE shareable_cards IS 'User-generated shareable rights information cards';

COMMENT ON COLUMN users.subscription_status IS 'User subscription level: free or pro';
COMMENT ON COLUMN kyr_guides.is_premium IS 'Whether this guide requires a premium subscription';
COMMENT ON COLUMN scripts.is_premium IS 'Whether this script requires a premium subscription';
COMMENT ON COLUMN interaction_logs.metadata IS 'Additional metadata about the interaction (JSON)';

-- Create a view for public guides (non-premium)
CREATE OR REPLACE VIEW public_guides AS
SELECT guide_id, title, content, category, created_at, state_specific
FROM kyr_guides
WHERE is_premium = false;

-- Create a view for public scripts (non-premium)
CREATE OR REPLACE VIEW public_scripts AS
SELECT script_id, language, scenario, text, created_at
FROM scripts
WHERE is_premium = false;

-- Grant access to views
GRANT SELECT ON public_guides TO anon, authenticated;
GRANT SELECT ON public_scripts TO anon, authenticated;
