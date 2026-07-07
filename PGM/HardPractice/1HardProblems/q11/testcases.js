// Expression: (a > 0 && b > 0) || (c !== 0 && !(a === b)) && (a + b !== c)
// Due to precedence (&&  before ||):
//   = (a>0 && b>0) || ((c!==0 && !(a===b)) && (a+b!==c))
//
// (1,2,3):  (T&&T)||(T&&T&&T)  = T||T = true
// (-1,-2,0):(F&&F)||(F&&T&&T)  = F||F = false
// (1,2,0):  (T&&T)||(F&&T&&T)  = T||F = true
// (0,0,5):  (F&&F)||(T&&F&&T)  = F||F = false
// (-1,2,1): (F&&T)||(T&&T&&F)  = F||F = false  (a+b=-1+2=1 === c=1)
// (-1,2,3): (F&&T)||(T&&T&&T)  = F||T = true
// (3,3,1):  (T&&T)||(T&&F&&T)  = T    = true   (left short-circuits)
// (0,0,3):  (F&&F)||(T&&F&&T)  = F||F = false  (a===b => !(a===b)=false)
module.exports = {
  testcases: [
    { input: [1,  2,  3], expected: true,  isPublic: true,  description: "both positive, left OR wins" },
    { input: [-1,-2,  0], expected: false, isPublic: true,  description: "left false, c===0 kills right" },
    { input: [1,  2,  0], expected: true,  isPublic: true,  description: "left true, short-circuits" },
    { input: [0,  0,  5], expected: false, isPublic: false, description: "left false, a===b kills right" },
    { input: [-1, 2,  1], expected: false, isPublic: false, description: "left false, a+b===c kills right" },
    { input: [-1, 2,  3], expected: true,  isPublic: false, description: "left false, right all true" },
    { input: [3,  3,  1], expected: true,  isPublic: false, description: "left true, short-circuits despite right" },
    { input: [0,  0,  3], expected: false, isPublic: false, description: "left false, a===b makes right false" },
  ],
  options: {}
};
