const isValid = function (s) {
  const stack = [];

  const map = {
    "(": ")",
    "[": "]",
    "{": "}",
  };

  for (const v of s) {
    if (map[v]) {
      stack.push(v);
    } else {
      if (stack.length === 0) return false;

      const lastOpen = stack.pop();
      if (v !== map[lastOpen]) return false;
    }
  }
  return stack.length === 0;
};
console.log(isValid("()()"));
console.log(isValid("()()["));
