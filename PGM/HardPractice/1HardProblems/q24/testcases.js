module.exports = {
  testcases: [
    {
      input: [1],
      expected: [[1]],
      isPublic: true,
      description: "1x1 table"
    },
    {
      input: [2],
      expected: [[1,2],[2,4]],
      isPublic: true,
      description: "2x2 table"
    },
    {
      input: [3],
      expected: [[1,2,3],[2,4,6],[3,6,9]],
      isPublic: true,
      description: "3x3 table"
    },
    {
      input: [4],
      expected: [[1,2,3,4],[2,4,6,8],[3,6,9,12],[4,8,12,16]],
      isPublic: false,
      description: "4x4 table"
    },
    {
      input: [5],
      expected: [[1,2,3,4,5],[2,4,6,8,10],[3,6,9,12,15],[4,8,12,16,20],[5,10,15,20,25]],
      isPublic: false,
      description: "5x5 table"
    },
  ],
  options: { type: 'JSON' }
};
