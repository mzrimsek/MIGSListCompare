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
