# Job Application Automation with Google Apps Script

An automated job outreach system built with Google Apps Script that reads recruiter contacts from a Google Sheet, generates personalized emails, and sends targeted job applications with a resume attachment.

## How It Works

1. Recruiter contacts and company details are maintained in a Google Sheet.
2. The script reads rows where the status is marked **Ready**.
3. A personalized email is generated using the contact's name, company, role, and custom message.
4. A resume PDF stored in Google Drive is attached automatically.
5. The email is sent through Gmail and the sheet is updated with:

   * Status → Sent
   * Date Sent → Current Timestamp
6. Processing stops after reaching the configured daily limit.

## Tech Stack

* Google Apps Script (JavaScript)
* Google Sheets
* Gmail Service
* Google Drive Service

## Sheet Structure

| Column | Field                 |
| ------ | --------------------- |
| C      | Recruiter Name        |
| D      | Recruiter Email       |
| F      | Company               |
| G      | Status (Ready / Sent) |
| H      | Date Sent             |
| I      | Custom Message        |
| K      | Role Applied For      |

## Sample Sheet

The actual Google Sheet used for outreach is not included in this repository because it contains personal and company contact information.

Create your own sheet using the structure shown above.

## Setup

1. Open a Google Sheet.
2. Navigate to Extensions → Apps Script.
3. Copy the contents of `Code.gs`.
4. Upload your resume PDF to Google Drive.
5. Update the resume file name in the script.
6. Mark rows with status `Ready`.
7. Run `sendJobApplications()`.
8. Grant Gmail, Drive, and Sheets permissions when prompted.

## Impact

Automates repetitive job outreach tasks including email generation, resume attachment, status tracking, and logging, significantly reducing manual effort.

## Disclaimer

This project is intended for legitimate job-search automation and productivity purposes. Users are responsible for complying with Gmail sending limits and applicable email outreach policies.
