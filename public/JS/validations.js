
  // Event listeners for immediate validation on input change
  document.getElementById("10thMarks").addEventListener("input", validateMarks);
  document.getElementById("10thMaxMarks").addEventListener("input", validateMarks);
  document.getElementById("12thMarks").addEventListener("input", validateMarks);
  document.getElementById("12thMaxMarks").addEventListener("input", validateMarks);
  document.getElementById("10thRollNo").addEventListener("input", validateRollNumber);
  document.getElementById("12thRollNo").addEventListener("input", validateRollNumber);
  document.getElementById("floatingAltmobno").addEventListener("input", validateAltMobile);
  document.getElementById("floatingPincode").addEventListener("input", validatePincode);
  document.getElementById("floatingAcNumber").addEventListener("input", validateAccountNumber);
  document.getElementById("floatingIFSC").addEventListener("input", validateIFSC);
  
  // Event listener for the Next button
  document.getElementById("nextButton").addEventListener("click", validateForm);

  function validateMarks() {
    const marks10th = parseFloat(document.getElementById("10thMarks").value);
    const maxMarks10th = parseFloat(document.getElementById("10thMaxMarks").value);
    const errorMessage10th = document.getElementById("errorMessage10th");
    const errorMessage10thMax = document.getElementById("errorMessage10thMax");

    if (!isNaN(marks10th) && !isNaN(maxMarks10th)) {
      if (maxMarks10th < marks10th) {
        errorMessage10th.innerText = "10th Maximum Marks should be greater than or equal to Marks Obtained.";
        errorMessage10th.style.display = "block";
      } else {
        errorMessage10th.innerText = "";
        errorMessage10th.style.display = "none";
      }
    }

    const marks12th = parseFloat(document.getElementById("12thMarks").value);
    const maxMarks12th = parseFloat(document.getElementById("12thMaxMarks").value);
    const errorMessage12th = document.getElementById("errorMessage12th");
    const errorMessage12thMax = document.getElementById("errorMessage12thMax");

    if (!isNaN(marks12th) && !isNaN(maxMarks12th)) {
      if (maxMarks12th < marks12th) {
        errorMessage12th.innerText = "12th Maximum Marks should be greater than or equal to Marks Obtained.";
        errorMessage12th.style.display = "block";
      } else {
        errorMessage12th.innerText = "";
        errorMessage12th.style.display = "none";
      }
    }
  }

  function validateRollNumber() {
    const roll10th = document.getElementById("10thRollNo").value;
    const errorMessageRoll10th = document.getElementById("errorMessageRoll10th");

    if (roll10th.length !== 10 || isNaN(roll10th)) {
      errorMessageRoll10th.innerText = "10th Roll No should be exactly 10 digits.";
      errorMessageRoll10th.style.display = "block";
    } else {
      errorMessageRoll10th.innerText = "";
      errorMessageRoll10th.style.display = "none";
    }

    const roll12th = document.getElementById("12thRollNo").value;
    const errorMessageRoll12th = document.getElementById("errorMessageRoll12th");

    if (roll12th.length !== 10 || isNaN(roll12th)) {
      errorMessageRoll12th.innerText = "12th Roll No should be exactly 10 digits.";
      errorMessageRoll12th.style.display = "block";
    } else {
      errorMessageRoll12th.innerText = "";
      errorMessageRoll12th.style.display = "none";
    }
  }

  function validateAltMobile() {
    const altMobile = document.getElementById("floatingAltmobno").value;
    const errorMessageAltMobile = document.getElementById("errorMessageAltMobile");

    if (altMobile.length !== 10 || isNaN(altMobile)) {
      errorMessageAltMobile.innerText = "Alt Mobile Number should be exactly 10 digits.";
      errorMessageAltMobile.style.display = "block";
    } else {
      errorMessageAltMobile.innerText = "";
      errorMessageAltMobile.style.display = "none";
    }
  }

  function validatePincode() {
    const pincode = document.getElementById("floatingPincode").value;
    const errorMessagePincode = document.getElementById("errorMessagePincode");

    if (pincode.length !== 6 || isNaN(pincode)) {
      errorMessagePincode.innerText = "Pincode should be exactly 6 digits.";
      errorMessagePincode.style.display = "block";
    } else {
      errorMessagePincode.innerText = "";
      errorMessagePincode.style.display = "none";
    }
  }

  function validateAccountNumber() {
    const accountNumber = document.getElementById("floatingAcNumber").value;
    const errorMessageAccountNumber = document.getElementById("errorMessageAccountNumber");

    if (accountNumber.length !== 11 || isNaN(accountNumber)) {
      errorMessageAccountNumber.innerText = "Account Number should be exactly 11 digits.";
      errorMessageAccountNumber.style.display = "block";
    } else {
      errorMessageAccountNumber.innerText = "";
      errorMessageAccountNumber.style.display = "none";
    }
  }

  function validateIFSC() {
    const ifsc = document.getElementById("floatingIFSC").value;
    const errorMessageIFSC = document.getElementById("errorMessageIFSC");

    if (ifsc.length !== 11) {
      errorMessageIFSC.innerText = "IFSC Code should be exactly 11 characters.";
      errorMessageIFSC.style.display = "block";
    } else {
      errorMessageIFSC.innerText = "";
      errorMessageIFSC.style.display = "none";
    }
  }

  function validateForm() {
    // Run all validations to ensure fields are checked
    validateMarks();
    validateRollNumber();
    validateAltMobile();
    validatePincode();
    validateAccountNumber();
    validateIFSC();

    // Check if there are any visible error messages
    const errorMessages = [
      document.getElementById("errorMessage10th").innerText,
      document.getElementById("errorMessage12th").innerText,
      document.getElementById("errorMessageRoll10th").innerText,
      document.getElementById("errorMessageRoll12th").innerText,
      document.getElementById("errorMessageAltMobile").innerText,
      document.getElementById("errorMessagePincode").innerText,
      document.getElementById("errorMessageAccountNumber").innerText,
      document.getElementById("errorMessageIFSC").innerText,
    ];

    const hasErrors = errorMessages.some(error => error !== "");

    if (hasErrors) {
      alert("Please correct the highlighted errors before proceeding.");
    } else {
      // Proceed to the next step
      alert("No errors found! Proceeding to the next step.");
      // Here you can implement the logic to proceed to the next step
    }
  }

