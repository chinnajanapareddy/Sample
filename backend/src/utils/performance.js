const getCategory = (marks) => {
  const values = Object.values(marks || {});
  const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;

  if (avg >= 75) return 'Excellent';
  if (avg >= 45) return 'Average';
  return 'Weak';
};

const weakSubjects = (marks) =>
  Object.entries(marks || {})
    .filter(([, score]) => score < 35)
    .map(([subject]) => subject);

module.exports = { getCategory, weakSubjects };
