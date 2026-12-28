// Recursive-descent arithmetic parser: no eval or Function.
export function calculate(source) {
  const text = source.replace(/\s/g, "").replaceAll("×", "*").replaceAll("÷", "/");
  if (!text || text.length > 120) throw new Error("Enter a valid expression.");
  const tokens = text.match(/(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[+\-*/()]/g) || [];
  if (tokens.join("") !== text) throw new Error("Invalid expression.");
  let pos = 0;
  function atom() {
    const token = tokens[pos++];
    if (token === "+" || token === "-") return token === "-" ? -atom() : atom();
    if (token === "(") {
      const result = sum();
      if (tokens[pos++] !== ")") throw new Error("Missing closing parenthesis.");
      return result;
    }
    if (token && /^(\d|\.)/.test(token)) return Number(token);
    throw new Error("Incomplete expression.");
  }
  function product() {
    let result = atom();
    while (tokens[pos] === "*" || tokens[pos] === "/") {
      const operator = tokens[pos++], value = atom();
      if (operator === "/" && value === 0) throw new Error("Cannot divide by zero.");
      result = operator === "*" ? result * value : result / value;
    }
    return result;
  }
  function sum() {
    let result = product();
    while (tokens[pos] === "+" || tokens[pos] === "-") {
      const operator = tokens[pos++], value = product();
      result = operator === "+" ? result + value : result - value;
    }
    return result;
  }
  const result = sum();
  if (pos !== tokens.length || !Number.isFinite(result)) throw new Error("Invalid result.");
  return Number(result.toPrecision(12));
}
