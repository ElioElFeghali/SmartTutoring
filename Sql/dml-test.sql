USE TUTORING_DB;

/* 1. Simple Selection, Projection, DISTINCT, LIKE, BETWEEN, IS NULL */
SELECT DISTINCT major FROM TUTOR;

SELECT * FROM ROOM WHERE description IS NULL;

SELECT * FROM ROOM WHERE type = 'Online';

SELECT * FROM TUTORINGSESSION
WHERE sessionDate BETWEEN '2026-11-16' AND '2026-11-18'
ORDER BY sessionDate ASC, timeStart DESC;

SELECT * FROM COURSE WHERE name LIKE '%Database%';

/* 2. Multi-Table Simple Join */
SELECT TS.sessionID, TS.sessionDate, T.fName AS tutorFirst, T.lName AS tutorLast, C.name AS courseName, R.rName AS roomName, R.type AS roomType
FROM TUTORINGSESSION TS, TUTOR T, COURSE C, ROOM R
WHERE TS.tutorID = T.tutorID
  AND TS.courseID = C.courseID
  AND TS.roomID = R.roomID;

/* 3. Left Outer Join - including tutors with no sessions*/
SELECT T.tutorID, T.fName, T.lName, TS.sessionID, TS.sessionDate
FROM TUTOR T LEFT JOIN TUTORINGSESSION TS ON T.tutorID = TS.tutorID;

/* 4. Aggregation with GROUP BY and HAVING*/
SELECT TS.tutorID, T.fName, T.lName, COUNT(STS.ratingNbr) AS totalReviews, AVG(STS.ratingNbr) AS avgRating
FROM TUTOR T, TUTORINGSESSION TS, STUDENTS_TUTORINGSESSION STS
WHERE T.tutorID = TS.tutorID AND TS.sessionID = STS.sessionID
GROUP BY TS.tutorID
HAVING AVG(STS.ratingNbr) >= 4.5;

/* 5. Nested Queries: Scalar Subquery & Column Subquery with IN / ALL */
SELECT tutorID, fName, lName, gpa
FROM TUTOR
WHERE gpa > (SELECT AVG(gpa) FROM TUTOR);

SELECT fName, lName
FROM STUDENT
WHERE studentID IN (SELECT studentID FROM STUDENTS_TUTORINGSESSION WHERE ratingNbr = 5);

SELECT paymentID, amount
FROM PAYMENT
WHERE amount >= ALL (SELECT amount FROM PAYMENT);

/* 6. Data Modification: UPDATE and DELETE*/
UPDATE STUDENTS_TUTORINGSESSION
SET ratingNbr = 5, reviewDescription = 'Updated review: very helpful session.'
WHERE studentID = 2024004 AND sessionID = 1004;

SELECT * FROM STUDENTS_TUTORINGSESSION WHERE studentID = 2024004;

/* 7. Views & Access Control*/
CREATE VIEW SESSION_OVERVIEW AS
SELECT TS.sessionID, TS.sessionDate, TS.timeStart, TS.timeEnd,
       T.fName AS tutorFName, T.lName AS tutorLName,
       C.courseID, C.name AS courseName, R.rName, R.type
FROM TUTORINGSESSION TS, TUTOR T, COURSE C, ROOM R
WHERE TS.tutorID = T.tutorID
  AND TS.courseID = C.courseID
  AND TS.roomID = R.roomID;

SELECT * FROM SESSION_OVERVIEW WHERE courseID = 'COE 418';

CREATE USER 'student_viewer' IDENTIFIED BY 'view123';
GRANT SELECT ON SESSION_OVERVIEW TO 'student_viewer';