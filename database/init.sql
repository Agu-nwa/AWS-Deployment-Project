CREATE TABLE IF NOT EXISTS tickets (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(160) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'open'
        CHECK (status IN ('open', 'in_progress', 'resolved')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO tickets (title, description, status)
VALUES
    ('Email access request', 'A staff member needs access to the company email system.', 'open'),
    ('Laptop performance issue', 'A workstation is running slowly and needs investigation.', 'in_progress'),
    ('Printer connectivity', 'The shared office printer is unavailable.', 'resolved')
ON CONFLICT DO NOTHING;
