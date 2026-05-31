function sendJobApplications() {

  const DAILY_LIMIT = 60;   // LIVE MODE

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();

  const resumeFile = DriveApp.getFilesByName("Your_Name_Resume.pdf").next();
  const resumeBlob = resumeFile.getBlob();

  let sentCount = 0;

  for (let i = 1; i < data.length; i++) {

    if (sentCount >= DAILY_LIMIT) break;

    let name = data[i][2];          // Column C
    let email = data[i][3];         // Column D
    let company = data[i][5];       // Column F
    let status = data[i][6];        // Column G
    let customLine = data[i][8];    // Column I
    let roleApplied = data[i][10];  // Column K

    if (status && status.toString().trim().toLowerCase() === "ready") {

      let subject = `Application for ${roleApplied ? roleApplied : "Software Developer Role"} - Your Name`;

      let body = `
Hi ${name},

${customLine}

I would like to express my strong interest in the ${roleApplied} role at ${company}. I have hands-on experience in MERN Stack and .NET technologies, along with API integration and performance optimization.

Previously, I worked as a Software Engineer at XYZ Company, contributing to production-level applications.

Please find my resume attached.

Best regards,
Your Name
(+91) 9XX-xx-xxxx
`;

      GmailApp.sendEmail(email, subject, body, {
        attachments: [resumeBlob]
      });

      // Update Status to Sent
      sheet.getRange(i + 1, 7).setValue("Sent");      // Column G

      // Update Date Sent
      sheet.getRange(i + 1, 8).setValue(new Date());  // Column H

      Logger.log("Sent to: " + email);

      sentCount++;
    }
  }

  Logger.log("Total Sent: " + sentCount);
}
