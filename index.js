/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([
    {
      type: "input",
      name: "url",
      message: "Enter the URL you want to turn into a QR code:",
    },
  ])
  .then((answers) => {
    var qr_svg = qr.image(answers.url, { type: "png" });
    qr_svg.pipe(fs.createWriteStream("qr_code.png"));
    fs.writeFile("url.txt", answers.url, (err) => {
      if (err) throw err;
      console.log("URL saved to url.txt");
    });
  })
  .catch((error) => {
    if (error.isTtyError) {
      console.log("Prompt cannot run in this terminal.");
    } else {
      console.log("Something went wrong:", error);
    }
  });
