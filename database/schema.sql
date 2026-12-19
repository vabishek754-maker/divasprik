-- Divasprik website database. Works on MySQL 8 and MariaDB 10.4+ (XAMPP).
-- Run with `npm run db:setup`, or import this file in phpMyAdmin.
-- It only creates what is missing: running it again never removes content.

-- Portfolio page
CREATE TABLE IF NOT EXISTS projects (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug          VARCHAR(90)  NOT NULL,
  title         VARCHAR(120) NOT NULL,
  category      VARCHAR(60)  NOT NULL,
  url           VARCHAR(400) NOT NULL DEFAULT '',
  client        VARCHAR(120) NOT NULL DEFAULT '',
  project_year  VARCHAR(4)   NOT NULL DEFAULT '',
  summary       VARCHAR(320) NOT NULL,
  overview      TEXT         NOT NULL,
  highlights    JSON         NOT NULL,
  services      JSON         NOT NULL,
  technologies  JSON         NOT NULL,
  cover_src     VARCHAR(400) NULL,
  cover_alt     VARCHAR(200) NOT NULL DEFAULT '',
  gallery       JSON         NOT NULL,
  published     TINYINT(1)   NOT NULL DEFAULT 0,
  sort_order    INT          NOT NULL DEFAULT 0,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_projects_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Blogs page
CREATE TABLE IF NOT EXISTS articles (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug          VARCHAR(90)  NOT NULL,
  title         VARCHAR(160) NOT NULL,
  excerpt       VARCHAR(320) NOT NULL,
  category      VARCHAR(60)  NOT NULL,
  article_date  DATE         NOT NULL,
  updated_date  DATE         NULL,
  author_name   VARCHAR(80)  NULL,
  author_role   VARCHAR(80)  NULL,
  cover_src     VARCHAR(400) NULL,
  art           SMALLINT     NOT NULL DEFAULT 0,
  featured      TINYINT(1)   NOT NULL DEFAULT 0,
  content       JSON         NOT NULL,
  published     TINYINT(1)   NOT NULL DEFAULT 0,
  sort_order    INT          NOT NULL DEFAULT 0,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_articles_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Photos replaced under "Site images". Places without a row use the original photo.
CREATE TABLE IF NOT EXISTS site_images (
  slot          VARCHAR(60)  NOT NULL,
  src           VARCHAR(400) NOT NULL,
  alt           VARCHAR(200) NOT NULL DEFAULT '',
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (slot)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Uploaded images. The bytes are kept in small pieces because many servers,
-- XAMPP included, refuse a single value over 1 MB.
CREATE TABLE IF NOT EXISTS uploads (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  path          VARCHAR(190) NOT NULL,
  mime          VARCHAR(40)  NOT NULL,
  size_bytes    INT UNSIGNED NOT NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_uploads_path (path)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS upload_parts (
  upload_id     INT UNSIGNED NOT NULL,
  part          SMALLINT UNSIGNED NOT NULL,
  data          MEDIUMBLOB   NOT NULL,
  PRIMARY KEY (upload_id, part),
  CONSTRAINT fk_upload_parts FOREIGN KEY (upload_id) REFERENCES uploads (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Goes up by one on each save, so two open admin windows cannot overwrite each other.
CREATE TABLE IF NOT EXISTS content_versions (
  collection    VARCHAR(20)  NOT NULL,
  version       INT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (collection)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
