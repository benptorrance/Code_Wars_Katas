let cc = "4556364607935616"
console.log(maskify(cc));

function maskify(cc) {
  cc = cc.split("");
  for (let i = 0; i<cc.length; i++){
    if(i >= cc.length -4){
      continue;
    }
    else{
      cc[i]= "#"
    }
  }
  cc = cc.join("")
  return cc
}