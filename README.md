# MIGS List Compare

# Setup

1. Add/Update migs_data.txt with the latest MIGS data from the HEX

- Copy and paste first name, last name, email from the MIGS export.
- There may be some clean up on some names to do before running the script. Remove any trailing empty lines.

2. Add/Update participants_emails.txt with last meeting's OpenSlides participants emails

- Copy email from the OpenSlides participants export.

# Running the script

```bash javascript
node index.js
```

Results will be printed to the console and saved to missingMigs.txt

# Using the Output

Create an import list of missing migs using the provided `participants-example.csv` file as a template. Then under the Participants tab in OpenSlides, click on the Import button from the menu and select the CSV.

## Creating the Import List

For LibreCalc: When pasting the output, select the first first_name cell and Paste Special > Use text import dialog and ensure that the delimiter is set to Tab.

All participants should be given the Delegates group and have their is_active and is_physical_person values set to 1.

Email all participants who have not yet been sent an OpenSlides invitation. Filter participants to those who have not received an email, then multiselect them and click on the Send Invitation button from the menu.
