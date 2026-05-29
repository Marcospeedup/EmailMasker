function maskEmail(email) {
  const atIndex = email.indexOf("@");
  
  const username = email.slice(0, atIndex);
  const domain = email.slice(atIndex);

  // keep first and last character, mask the rest
  const firstChar = username[0];
  const lastChar = username[username.length - 1];
  const middleMask = "*".repeat(username.length - 2);

  return firstChar + middleMask + lastChar + domain;
}

// email variable outside the function
const email = "Hello.World@zemail.ca";

// log output
console.log(maskEmail(email));