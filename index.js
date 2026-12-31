const fs = require("fs");
const path = require("path");

const participantsEmailFile = path.join(
  `${__dirname}/data`,
  "participants_email.txt",
); // list of previous meeting participants' emails
const migsDataFile = path.join(`${__dirname}/data`, "migs_data.txt"); // list of current MIGS data with First Name, Last Name, and Email separated by tabs
const missingMigsFile = path.join(`${__dirname}/data`, "missingMigs.txt"); // output file for missing MIGS First Name, Last Name, and Email that need to be imported

const migsData = fs.readFileSync(migsDataFile, "utf-8").split("\n");
const migsEmail = migsData.map((migs) => migs.split("\t")[2]);
const participantEmails = fs
  .readFileSync(participantsEmailFile, "utf-8")
  .split("\n");

const missingMigsEmail = migsEmail.filter(
  (mig) => !participantEmails.includes(mig),
);
const missingMigsData = migsData.filter((migs) =>
  missingMigsEmail.includes(migs.split("\t")[2]),
);
const formattedMissingMigsData = missingMigsData.map((migs) => {
  const [firstName, lastName, email] = migs.split("\t");
  const lastInitial = lastName.charAt(0).toUpperCase();
  return `${firstName}\t${lastInitial}\t${email}`;
});

console.log("Missing MIGS:");
console.log(missingMigsEmail);
console.log(`Total missing MIGS: ${missingMigsEmail.length}`);

// clear the missingMigs.txt file before writing new data
fs.writeFileSync(missingMigsFile, "", "utf-8");

const missingMigsDataToWrite = formattedMissingMigsData.join("\n");
fs.writeFileSync(missingMigsFile, missingMigsDataToWrite, "utf-8");
