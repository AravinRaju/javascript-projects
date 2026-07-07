module.exports = {
  testcases: [
    { input: ["Monday"],    expected: "Weekday", isPublic: true,  description: "Monday" },
    { input: ["Saturday"],  expected: "Weekend", isPublic: true,  description: "Saturday" },
    { input: ["Sunday"],    expected: "Weekend", isPublic: true,  description: "Sunday" },
    { input: ["holiday"],   expected: "invalid", isPublic: true,  description: "not a day name" },
    { input: ["Tuesday"],   expected: "Weekday", isPublic: false, description: "Tuesday" },
    { input: ["Wednesday"], expected: "Weekday", isPublic: false, description: "Wednesday" },
    { input: ["Thursday"],  expected: "Weekday", isPublic: false, description: "Thursday" },
    { input: ["Friday"],    expected: "Weekday", isPublic: false, description: "Friday" },
    { input: ["MONDAY"],    expected: "invalid", isPublic: false, description: "wrong capitalisation" },
    { input: ["saturday"],  expected: "invalid", isPublic: false, description: "all lowercase" },
    { input: [""],          expected: "invalid", isPublic: false, description: "empty string" },
  ],
  options: {}
};
