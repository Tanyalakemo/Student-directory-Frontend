
USE StudentDirectoryDB;
GO

CREATE TABLE Students (
    StudentID INT IDENTITY(1,1) PRIMARY KEY,
    FullName VARCHAR(150),
    Course VARCHAR(100)
);


ALTER TABLE Students
ADD DOB DATE,
    Gender VARCHAR(10),
    Contact VARCHAR(20),
    Residence VARCHAR(100);

    DELETE FROM Students;  

    DBCC CHECKIDENT ('Students', RESEED, 0);

    CREATE TABLE Users (
    UserID INT IDENTITY(1,1) PRIMARY KEY,
    Username VARCHAR(50) UNIQUE NOT NULL,
    PasswordHash VARCHAR(255) NOT NULL,
    Role VARCHAR(20) NOT NULL
);

INSERT INTO Users (Username, PasswordHash, Role)
VALUES (
  'admin',
  '$2b$10$zX27NtaA6pr4jO6mvQAPC.Pl3EgQ/aHwCHtxpZIPFVsbQt9d/r0NC',
  'admin'
);