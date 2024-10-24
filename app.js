const express = require('express');
const path = require('path');
const ejsMate = require('ejs-mate');
const methodOverride = require('method-override');
const mysql = require('mysql2');
const app = express();
const { faker, da } = require('@faker-js/faker');
const session = require('express-session');
const { sendEmail } = require('./EmailSender');
const { sendacceptedEmail } = require('./Acceptemail');
const { rejectedemail } = require('./DeleteEmail');



app.use(session({
  secret: 'your_secret_key', 
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }  
}));


const port  = 3000;

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'misform_app',
    password: 'viky4752G@'
});

// Check the connection to the MySQL database
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err.stack);
        return;
    }
    console.log('Connected to MySQL as id ' + connection.threadId);
});

app.set("view-engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"/public/materials")));
app.use(express.static(path.join(__dirname,"/public/CSS")));
app.use(express.static(path.join(__dirname,"/public/JS")));
app.use(methodOverride('_method'));
app.use(express.urlencoded({extended : true }));
app.use(express.json());
app.engine('ejs',ejsMate);

app.get("/",(req,res)=>{
    res.render('login.ejs');
})

app.get("/login", (req, res) => {
  res.render('login1.ejs');
});

app.post("/admin/login", (req, res) => {
  const { username, password } = req.body;

  const validUsername = "vicky150328";
  const validPassword = "kala@1987";

  console.log("Received Username:", username);
  console.log("Received Password:", password);

  if (username === validUsername && password === validPassword) {
    req.session.user = {
      username: validUsername,
    };

    console.log("Login successful! Redirecting to /admin");
    return res.redirect('/admin');
  } else {
    console.log("Invalid credentials! Redirecting to /login");
    return res.redirect('/login');
  }
});


function isAuthenticated(req, res, next) {
  if (req.session.user) {
    return next();
  } else {
    console.log("Unauthorized access attempt! Redirecting to /login");
    return res.redirect('/login');
  }
}

app.get("/admin", isAuthenticated, (req, res) => {
  let q = `SELECT * FROM userdata`;
  let q1 = `SELECT * FROM olduserLeaveForm`;

  // Run both queries in parallel using async control (or a Promise)
  connection.query(q, (err, userdataResults) => {
    if (err) {
      console.error('Error fetching userdata:', err);
      return res.status(500).send('Database error');
    }

    connection.query(q1, (err, leaveFormResults) => {
      if (err) {
        console.error('Error fetching olduserLeaveForm:', err);
        return res.status(500).send('Database error');
      }

      // Render the view after both queries are done
    
      console.log(leaveFormResults);
      res.render('admin.ejs', {
        datas:userdataResults,
        leaveFormsdatas: leaveFormResults
      });
    });
  });
});





app.post('/home', (req, res) => {
  let { applicationnum, email, mobilenum } = req.body;

  if (applicationnum && email && mobilenum) {
    connection.query(`SELECT * FROM user WHERE applicationnum = ?`, [applicationnum], (err, result) => {
      if (err) {
        console.error('Database query error:', err);
        return res.status(500).send('Database error');
      }

      if (result.length > 0) {
        // Assuming 'id' is a field in the result
        let data = result[0];

        // Store the values in the session
        req.session.applicationnum = applicationnum;
        req.session.email = email;
        req.session.mobilenum = mobilenum;
        req.session.id = data.id;  // Store the id from the query result

        // Render 'Form.ejs' with the session data
        res.render('Form.ejs', {
          applicationnum: req.session.applicationnum,
          email: req.session.email,
          mobilenum: req.session.mobilenum
        });
      } else {
        // If no data found with the given application number
        console.log('No data found for the given application number');
        res.redirect('/');
      }
    });
  } else {
    // Redirect to home if required form data is missing
    console.log('Required form data missing! Redirecting to home.');
    res.redirect('/');
  }
});





app.post('/home/Userinfo', (req, res) => {
  
  if (!req.session) {
    return res.status(400).send('Session expired. Please log in again.');
  }

  
  const {id, applicationnum, email, mobilenum } = req.session;

  
  const {
    firstname, Lastname, Aadharnum, AltMobilenum, TempAddress, PermanentAddress,
    Caste, Religion, City, State, Pincode, AccountHolder, Accountnum, IFSC, ParentsOccupation,
    incomerange, course, Roll10th, State10th, Marks10th, MaxMarks10th, Roll12th,
    State12th, Marks12th, MaxMarks12th
  } = req.body;

  if (!applicationnum || !email || !mobilenum) {
    return res.status(400).send('Login required.');
  }

  if (!firstname || !Lastname || !Aadharnum || !Marks10th || !MaxMarks10th || !Marks12th || !MaxMarks12th) {
    return res.status(400).send('Please fill all required fields.');
  }

  const q = `INSERT INTO userdata (
    id,firstName, LastName, email, Aadharnum, Mobilenum, AltMobilenum, TempAddress, PermanentAddress,
    Caste, Religion, City, State, Pincode, AccountHolder, Accountnum, IFSC, ParentsOccupation, 
    incomeRange, applicationnum, course, Roll10th, State10th, Marks10th, MaxMarks10th, Roll12th, 
    State12th, Marks12th, MaxMarks12th
  ) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? );`;

  
  const values = [
    id,firstname, Lastname, email, Aadharnum, mobilenum, AltMobilenum, TempAddress, PermanentAddress,
    Caste, Religion, City, State, Pincode, AccountHolder, Accountnum, IFSC, ParentsOccupation,
    incomerange, applicationnum, course, Roll10th, State10th, Marks10th, MaxMarks10th, Roll12th,
    State12th, Marks12th, MaxMarks12th
  ];

  // Perform the SQL query
  connection.query(q, values, (err, result) => {
    if (err) {
      console.error('Database query error:', err);
      return res.status(500).send('A database error occurred. Please try again later.');
    }
    console.log('Insert result:', result);
    res.send('Thank you for filling out the form!');
  });

  console.log('Form data received:', req.body);
});


app.get("/admin/acceptedStudents", isAuthenticated, (req, res) => {
  let q = `SELECT * FROM acceptuserdata`;
  let q1 = `SELECT * FROM acceptolduserLeaveForm`;

  // Run both queries in parallel using async control (or a Promise)
  connection.query(q, (err, acceptedStudentsResults) => {
    if (err) {
      console.error('Error fetching accepted students:', err);
      return res.status(500).send('Database error');
    }

    connection.query(q1, (err, acceptedLeaveFormResults) => {
      if (err) {
        console.error('Error fetching accepted leave forms:', err);
        return res.status(500).send('Database error');
      }

      // Render the view after both queries are done
      res.render('adminaccepted.ejs', {
        datas : acceptedStudentsResults,
        acceptedLeaveForms: acceptedLeaveFormResults
      });
    });
  });
});

app.get("/admin/accepted/:id",isAuthenticated,(req,res) =>{
  let {id} = req.params;
  let q= `select * from acceptuserdata where id = '${id}'`;
  connection.query(q, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error');
    }
    let data = result[0];
    res.render('view2.ejs', {data} );
  });
})

app.get("/admin/leaveform/accepted/:id",isAuthenticated,(req,res) =>{
  let {id} = req.params;
  let q= `select * from acceptolduserLeaveForm where id = '${id}'`;
  connection.query(q, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error');
    }
    let data = result[0];
    data.startdate = getFormattedDate(data.startdate);
    data.enddate = getFormattedDate(data.enddate);
    res.render('viewLeaveForm2.ejs', {data} );
  });
})



app.get("/admin/:id",isAuthenticated,(req,res) =>{
  let {id} = req.params;
  let q= `select * from userdata where id = '${id}'`;
  connection.query(q, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error');
    }
    if (result.length === 0) {
      return res.status(404).send('Leave form not found');
    }
    let data = result[0];
    // console.log(data,result);
    res.render('view.ejs', {data} );
  });
})

function getFormattedDate(date) {
  if (!(date instanceof Date)) {
      throw new Error('Input must be a Date object');
  }
  
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
  const formattedDate = date.toLocaleDateString('en-IN', options);
  
  return formattedDate;
}

// Example usage:
// const date = new Date('Tue Oct 01 2024 00:00:00 GMT+0530 (India Standard Time)');
// console.log(getFormattedDate(date)); // Output: "01/10/2024"

app.get("/admin/leaveForm/:id", isAuthenticated, (req, res) => {
  let { id } = req.params;
  // Use parameterized query to prevent SQL injection
  let q = `SELECT * FROM olduserLeaveForm WHERE id = ?`; // Make sure 'id' is a column in the olduserLeaveForm table
  
  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error('Database query error:', err);
      return res.status(500).send('Database error');
    }
    
    if (result.length === 0) {
      return res.status(404).send('Leave form not found');
    }

    let data = result[0];
    data.startdate = getFormattedDate(data.startdate);
    data.enddate = getFormattedDate(data.enddate);
    // console.log(data, result);
    res.render('viewLeaveForm.ejs', { data }); // Render a different view for leave forms
  });
});


app.delete("/admin/:id", isAuthenticated, (req, res) => {
  const { id } = req.params;

  try {
    // First, select the email of the record to be deleted
    connection.query(`SELECT email FROM userdata WHERE id = ?`, [id], (err, results) => {
      if (err) throw err;

      if (results.length > 0) {
        const recipientEmail = results[0].email;

        // Now, delete the record
        connection.query(`DELETE FROM userdata WHERE id = ?`, [id], (err, deleteResults) => {
          if (err) throw err;
          
          rejectedemail(recipientEmail); // Send rejection email
          res.redirect("/admin"); // Redirect to admin page
        });
      } else {
        res.status(404).send("Record not found");
      }
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
});


app.delete("/admin/leaveForm/:id", isAuthenticated, (req, res) => {
  const { id } = req.params;

  try {
    connection.query(`SELECT email FROM olduserLeaveForm WHERE id = ?`, [id], (err, results) => {
      if (err) throw err;

      if (results.length > 0) {
        const recipientEmail = results[0].email;

        connection.query(`DELETE FROM olduserLeaveForm WHERE id = ?`, [id], (err, deleteResults) => {
          if (err) throw err;
          
          rejectedemail(recipientEmail); 
          res.redirect("/admin");
        });
      } else {
        res.status(404).send("Record not found");
      }
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
});



app.post("/admin/acceptStudent/:id", isAuthenticated,async (req, res) => {
  const studentId = req.params.id;
  let getUserQuery = `SELECT * FROM userdata WHERE id = ?`;
  let deleteUserQuery = `DELETE FROM userdata WHERE id = ?`;
  let insertUserQuery = `INSERT INTO acceptuserdata SET ?`;

  
  connection.query(getUserQuery, [studentId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error while fetching user');
    }
    
    
    if (result.length === 0) {
      return res.status(404).send('User not found');
    }

    
    let userData = result[0];

    
    connection.query(deleteUserQuery, [studentId], (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send('Database error while deleting user');
      }

    
      connection.query(insertUserQuery, userData, (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).send('Database error while inserting user');
        }

        const recipientEmail = userdata.email;
        sendacceptedEmail(recipientEmail);
        res.redirect("/admin");
      });
    });
  });
});


app.post("/admin/leaveForm/:id", isAuthenticated, async (req, res) => { 
  const leaveFormId = req.params.id;
  
  const getUserQuery = `SELECT * FROM olduserLeaveForm WHERE id = ?`;
  const deleteUserQuery = `DELETE FROM olduserLeaveForm WHERE id = ?`;
  const insertUserQuery = `INSERT INTO acceptolduserLeaveForm SET ?`;

  try {
    // Fetch user leave form data
    const [leaveFormResults] = await connection.promise().query(getUserQuery, [leaveFormId]);
    
    if (leaveFormResults.length === 0) {
      return res.status(404).json({ message: 'Leave form not found' });
    }

    const leaveFormData = leaveFormResults[0];
    console.log(leaveFormData)

    // Delete the leave form
    await connection.promise().query(deleteUserQuery, [leaveFormId]);

    // Insert into accepted leave forms
    await connection.promise().query(insertUserQuery, leaveFormData);

    // Redirect to admin page
    const recipientEmail = leaveFormData.email;
    sendacceptedEmail(recipientEmail);
     
    res.redirect("/admin");

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Database error', error: err.message });
  }
});


app.get("/logout", (req, res) => {
  // Set headers to prevent the browser from caching the page
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  // Destroy the user session
  req.session.destroy((err) => {
    if (err) {
      console.log("Error destroying session:", err);
      return res.redirect('/home'); // If there's an error, redirect to the home page
    }

    // Successfully logged out
    console.log("User logged out successfully!");

    // Redirect to login page after logout
    res.redirect('/');
  });
});

app.get("/logout1", (req, res) => {
  // Destroy the user session
  req.session.destroy((err) => {
    if (err) {
      console.log("Error destroying session:", err);
      return res.redirect('/admin'); // If there's an error, redirect back to admin
    }

    // Successfully logged out
    console.log("User logged out successfully!");
    res.redirect('/login'); // Redirect to login page after logout
  });
});



app.get("/olduser/login",(req,res)=>{
  res.render('oldstudentlogin.ejs');
})


app.post("/olduser/login", (req, res) => {
  let { email, password } = req.body;

  if (email && password) {
    connection.query(`SELECT * FROM olduser WHERE email = ?`, [email], (err, result) => {
      if (err) {
        console.error('Database query error:', err);
        return res.status(500).send('Database error');
      }

      if (result.length > 0) {
        let data = result[0];

        // Check if the entered password matches (you should ideally use hashed passwords)
        if (data.password === password) {

          // Store necessary values in the session
          req.session.email = data.email;
          req.session.id = data.id;  
          req.session.mobilenum = data.mobilenum; // Assuming 'mobilenum' is a field in your DB
          
          // Render 'Form.ejs' with the session data
          // console.log(data);

          console.log(req.session);
          res.render('Form1.ejs', {
            data
          });
        } else {
          console.log('Incorrect password for the given email');
          res.redirect('/olduser/login'); // Redirect if the password doesn't match
        }
      } else {
        console.log('No data found for the given email');
        res.redirect('/olduser/login');
      }
    });
  } else {
    console.log('Required form data missing! Redirecting to login.');
    res.redirect('/olduser/login');
  }
});


app.post('/olduser/leaveform', (req, res) => {
  // Check if the session exists
  if (!req.session || !req.session.email) {
    return res.status(400).send('Session expired. Please log in again.');
  }

  const { id , email} = req.session;  // Get user ID from session
  
  console.log(req.session);

  const {
    firstname, lastname, rollno, course, semester, mobileno, roomno, startdate, enddate, reason
  } = req.body;  // Get data from the form

  // Validate the required fields
  if (!startdate || !enddate || !reason) {
    return res.status(400).send('Please fill all required fields.');
  }

  // Validate other fields that shouldn't be null
  if (!firstname || !lastname || !rollno || !course || !semester || !mobileno || !roomno) {
    return res.status(400).send('Please fill out all personal details.');
  }

  // SQL query to insert the leave form data
  const q = `
    INSERT INTO olduserLeaveForm (
      id, firstname, lastname, rollno, course, semester, mobileno, roomno, startdate, enddate, reason , email 
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? ,?);
  `;

  // Values array
  const values = [id, firstname, lastname, rollno, course, semester, mobileno, roomno, startdate, enddate, reason ,email];

  // Log the form data for debugging purposes
  // console.log('Leave form data received:', req.body);

  // Execute the query
  connection.query(q, values, (err, result) => {
    if (err) {
      console.error('Database query error:', err);
      return res.status(500).send('A database error occurred. Please try again later.');
    }

    // Log the successful result (for debugging)
    console.log('Insert result:', result);

    // Send success response to the client
    const recipientEmail = email;
    sendEmail(recipientEmail);
    res.send('Leave form submitted successfully!');
  });
});


app.listen(port, () => {
    console.log("App is Listening on port", port);
});
