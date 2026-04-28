CREATE TABLE IF NOT EXISTS author(
    id int AUTO_INCREMENT PRIMARY KEY,
    uid  VARCHAR(300) not null,
    profile_pic_url VARCHAR(300) default null,
    username VARCHAR(100) not null,
    firstname  VARCHAR(100) not null,
    lastname  VARCHAR(100) not null,
    email VARCHAR(300) not null,
    phone VARCHAR(100) not null,
    password VARCHAR(300) not null,
    social_space json default '{}',
    bio VARCHAR(400) not null,
    status ENUM('active','inactive') DEFAULT 'active',
    role ENUM('reader','contributor','admin') DEFAULT 'reader',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blog(
    id int AUTO_INCREMENT PRIMARY KEY,
    author_id int not null,
    title text not null,
    slug text not null,
    content TEXT not null,
    category TEXT not null,
    description text not null,
    keywords text not null,
    thumbnail text not null,
    views int default 0,
    status ENUM('draft','published','pending','rejected') DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    index (author_id, title),
    FOREIGN KEY (author_id) REFERENCES author(id) ON DELETE CASCADE
);


create table if not exists categories(
    id int AUTO_INCREMENT PRIMARY KEY,
    name TEXT not null,
    keywords TEXT not null,
    description TEXT not null,
    slug TEXT not null,
    status ENUM('active','pending') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);