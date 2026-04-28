function digPow(n, p){
  // ...
  let sum = 0;
  let digits = [...n.toString()];
  for (let i = 0; i<digits.length ; i++){
    sum += digits[i]**(p+i);
  }
  if (sum % n === 0){
    let k = sum/n
    return k;
  }
  else{
    return -1
  }
}

console.log(digPow(89,1));