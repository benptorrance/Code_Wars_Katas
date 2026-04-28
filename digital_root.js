let n = 456;
console.log(digitalRoot(n));


function digitalRoot(n) {
  // ...
  n = n.toString().replace(/[,]/g,'').split("");
  let root = 0;
  for (let i = 0; i<n.length; i++){
    n[i] = parseInt(n[i]);
    root += n[i];
  }
  root = root.toString().split('');
  if (root.length >= 2){
    root = digitalRoot(root);
  }
  return parseInt(root);
}