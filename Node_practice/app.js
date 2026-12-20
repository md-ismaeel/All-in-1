// function greeting(name) {
//   console.log(`Good morning ${name}`);
// }

// const hi = (name) => {
//   return `Hello ${name}`;
// };

// const users = ["ismail", "rajesh", "sandeep", "ismail", "sandeep", "sandeep"];
// const uniqUsers1 = [...new Set(users)];

// const countProperty = Object.entries(users).length;
// console.log("countProperty", countProperty);

// console.log(uniqUsers1);
// export { greeting, hi };

import os from "node:os";
console.log(
  os.cpus().length,
  os.totalmem(),
  os.freemem(),
  os.hostname(),
  os.platform(),
);

const totalGB = (os.totalmem() / 1024 ** 3).toFixed(2);
const freeGB = (os.freemem() / 1024 ** 3).toFixed(2);

console.log(`RAM: ${freeGB} GB free / ${totalGB} GB total`);