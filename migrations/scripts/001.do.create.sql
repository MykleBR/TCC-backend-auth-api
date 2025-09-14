CREATE EXTENSION IF NOT EXISTS "uuid-ossp" SCHEMA public;
-- 1. Tabelas principais

CREATE TABLE "user" (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    status VARCHAR(2) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    email_confirmed BOOLEAN DEFAULT FALSE,
    roles TEXT[] DEFAULT '{}',
    google_id VARCHAR(255),
    person_id UUID,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
);

CREATE TABLE company (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cnpj VARCHAR(18) NOT NULL UNIQUE,
    fantasy_name VARCHAR(255) NOT NULL,
    social_reason VARCHAR(255) NOT NULL,
    state_registration VARCHAR(50),
    address_id UUID NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    responsible_id UUID,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP,
    CONSTRAINT fk_company_responsible FOREIGN KEY (responsible_id) REFERENCES "user"(id) ON DELETE SET NULL
);

CREATE TABLE menu (
    id UUID PRIMARY KEY NOT NULL DEFAULT uuid_generate_v4(),
    id_parent UUID,
    mode VARCHAR(255) NOT NULL DEFAULT 'company',
    sequence INT,
    title VARCHAR(255) NOT NULL,
    permission_key VARCHAR(255),
    permission_value INT,
    icon VARCHAR(255),
    url VARCHAR(255),
    category BOOLEAN DEFAULT false
);

CREATE TABLE permission (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(255) NOT NULL UNIQUE,
    mode VARCHAR(50) NOT NULL,
    type VARCHAR(50) NOT NULL
);

-- 2. Tabelas que dependem das anteriores
CREATE TABLE "group" (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    id_company UUID NOT NULL,
    id_user UUID,
    main BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP,
    CONSTRAINT fk_group_company FOREIGN KEY (id_company) REFERENCES company(id) ON DELETE CASCADE,
    CONSTRAINT fk_group_user FOREIGN KEY (id_user) REFERENCES "user"(id) ON DELETE SET NULL
);

CREATE TABLE group_permission (
    id_group UUID NOT NULL,
    id_permission UUID NOT NULL,
    permission_level INT,
    PRIMARY KEY (id_group, id_permission),
    FOREIGN KEY (id_group) REFERENCES "group"(id) ON DELETE CASCADE,
    FOREIGN KEY (id_permission) REFERENCES permission(id) ON DELETE CASCADE
);

CREATE TABLE user_group (
    id_user UUID NOT NULL,
    id_group UUID NOT NULL,
    PRIMARY KEY (id_user, id_group),
    FOREIGN KEY (id_user) REFERENCES "user"(id) ON DELETE CASCADE,
    FOREIGN KEY (id_group) REFERENCES "group"(id) ON DELETE CASCADE
);

CREATE TABLE user_company (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    id_user UUID NOT NULL,
    id_company UUID NOT NULL,
    status VARCHAR(10) NOT NULL,
    accepted BOOLEAN DEFAULT FALSE,
    CONSTRAINT fk_user_company_user FOREIGN KEY (id_user) REFERENCES "user"(id) ON DELETE CASCADE,
    CONSTRAINT fk_user_company_company FOREIGN KEY (id_company) REFERENCES company(id) ON DELETE CASCADE
);

CREATE TABLE email_confirmation (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cpf VARCHAR(14) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    code VARCHAR(10) NOT NULL,
    status VARCHAR(50) NOT NULL,
    type VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
);

CREATE TABLE invite (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    person_type VARCHAR(50) NOT NULL,
    groups TEXT[] DEFAULT '{}',
    id_company UUID NOT NULL,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
);


