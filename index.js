// The provided course information.
const CourseInfo = {
  id: 451,
  name: "Introduction to JavaScript"
};

// The provided assignment group.
const AssignmentGroup = {
  id: 12345,
  name: "Fundamentals of JavaScript",
  course_id: 451,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500
    }
  ]
};

// The provided learner submission data.
const LearnerSubmissions = [
  {
    learner_id: 125,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-25",
      score: 47
    }
  },
  {
    learner_id: 125,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-12",
      score: 150
    }
  },
  {
    learner_id: 125,
    assignment_id: 3,
    submission: {
      submitted_at: "2023-01-25",
      score: 400
    }
  },
  {
    learner_id: 132,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
      score: 39
    }
  },
  {
    learner_id: 132,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-03-07",
      score: 140
    }
  }
];

try {
  const result = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);
  console.log(result);
} catch (error) {
  console.log("Error: " + error.message);
}

function getLearnerData(course, ag, submissions) {
  if (ag.course_id !== course.id) {
    throw new Error("assignment group does not match course");
  }

  const results = [];

  // get a list of learner ids with no repeats
  const learnerIds = [];
  for (let i = 0; i < submissions.length; i++) {
    const currentId = submissions[i].learner_id;
    if (learnerIds.includes(currentId) === false) {
      learnerIds.push(currentId);
    }
  }

// build one result object for each learner
for (const learnerId of learnerIds) {
  const learnerResult = { id: learnerId };
  let totalScore = 0;
  let totalPossible = 0;

  for (let i = 0; i < submissions.length; i++) {
    const sub = submissions[i];

    // skip submissions that belong to a different learner
    if (sub.learner_id !== learnerId) {
      continue;
    }

    // find the assignment that matches this submission
    let assignment = null;
    for (const a of ag.assignments) {
      if (a.id === sub.assignment_id) {
        assignment = a;
        break;
    }
    }

    // skip if no matching assignment or points is 0 (cant divide by 0)
    if (assignment === null || assignment.points_possible === 0) {
      continue;
    }

// skip if score is not a number
    if (typeof sub.submission.score !== "number") {
        continue;
}
    // skip assignments that are not due yet
    const dueDate = new Date(assignment.due_at);
    const today = new Date();
    if (dueDate > today) {
      continue;
    }

    let score = sub.submission.score;

    // take off 10 percent of total points if submitted late
    const submittedDate = new Date(sub.submission.submitted_at);
    if (submittedDate > dueDate) {
    score = score - (assignment.points_possible * 0.1);    }

    learnerResult[assignment.id] = score / assignment.points_possible;

    totalScore = totalScore + score;
    totalPossible = totalPossible + assignment.points_possible;
  }

  learnerResult.avg = totalScore / totalPossible;
  results.push(learnerResult);
}

  return results;
}