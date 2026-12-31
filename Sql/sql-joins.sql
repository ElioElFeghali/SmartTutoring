USE tutoring_db;

-- 1. Joined View: Full Session Details (Session + Tutor + Course + Room)
CREATE VIEW V_SESSION_DETAILS (sessionID, sessionDate, timeStart, timeEnd, tutorID, tutorFName, tutorLName, courseID, courseName, coordinatorID, roomID, roomName, roomCapacity, roomType)
AS
SELECT TS.sessionID, TS.sessionDate, TS.timeStart, TS.timeEnd,
       T.tutorID, T.fName, T.lName,
       C.courseID, C.name, C.coordinatorID,
       R.roomID, R.rName, R.capacity, R.type
FROM TUTORINGSESSION TS, TUTOR T, COURSE C, ROOM R
WHERE TS.tutorID = T.tutorID
  AND TS.courseID = C.courseID
  AND TS.roomID = R.roomID;

-- 2. Grouped & Joined View: Tutor Ratings per Course
CREATE VIEW V_TUTOR_RATINGS (tutorID, fName, lName, major, gpa, courseID, courseName, grade, avgRating, reviewCount)
AS
SELECT T.tutorID, T.fName, T.lName, T.major, T.gpa,
       C.courseID, C.name, TC.grade,
       AVG(STS.ratingNbr), COUNT(STS.ratingNbr)
FROM TUTOR T, TUTOR_COURSE TC, COURSE C, TUTORINGSESSION TS, STUDENTS_TUTORINGSESSION STS
WHERE T.tutorID = TC.tutorID
  AND TC.courseID = C.courseID
  AND T.tutorID = TS.tutorID
  AND C.courseID = TS.courseID
  AND TS.sessionID = STS.sessionID
GROUP BY T.tutorID, T.fName, T.lName, T.major, T.gpa, C.courseID, C.name, TC.grade;

-- 3. Joined View: Payment Details with Student and Tutor Names
CREATE VIEW V_PAYMENT_DETAILS (paymentID, paymentDate, amount, studentID, studentFName, studentLName, tutorID, tutorFName, tutorLName, sessionID, couponID)
AS
SELECT P.paymentID, P.paymentDate, P.amount,
       S.studentID, S.fName, S.lName,
       T.tutorID, T.fName, T.lName,
       P.sessionID, P.couponID
FROM PAYMENT P, STUDENT S, TUTOR T
WHERE P.studentID = S.studentID
  AND P.tutorID = T.tutorID;