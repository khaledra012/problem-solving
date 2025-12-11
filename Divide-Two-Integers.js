const divid = function (dividend, divisor) {
  if (dividend === -2147483648 && divisor === -1) return 2147483648;

  const isNegative = (dividend < 0) ^ (divisor < 0);

  let dvd = Math.abs(dividend);
  let dvs = Math.abs(divisor);
  let quotient = 0;

  while (dvd >= dvs) {
    let temp = dvs;
    let multible = 1;

    while (dvd >= temp + temp) {
      temp += temp;
      multible += multible;
    }
    dvd -= temp;
    quotient += multible;
  }

  return isNegative ? -quotient : quotient;
};

console.log(divid(10, 3));
