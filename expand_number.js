function expandedForm(num) {
  // Your code here
  num = [...num.toString()];
  let answer = [];
  let expanded = 0;
  for (let i =0; i<num.length; i++){
    if (i>0 && num[i]!=0){
      expanded = num[i] * 10 ** (num.length-1-i);

      answer.push(` + ${expanded}`);
    }
    else if (i=== 0){
      expanded = num[i] * 10 ** (num.length-1-i);
      console.log(expanded);
      answer.push(`${expanded}`);
    }
  }
  return answer.join("");
}

console.log(expandedForm());