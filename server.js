import express from "express";

const employees = [
    {
        name: "Blaine Sterling",
        title: "Chief Executive Officer",
        description:
            "Providing strategic vision at a level of abstraction that prevents unnecessary details.",
        image: "/images/blaine.jpg"
    },
    {
        name: "Eli Mercer",
        title: "Senior Full-Stack Solutions Architect",
        description:
            "Builds the things management has already announced.",
        image: "/images/eli.jpg"
    },
    {
        name: "Madison Vale",
        title: "VP of People, Culture & Human Optimization",
        description:
            "Helping employees reach their full algorithmically determined potential.",
        image: "/images/madison.jpg"
    },
    {
        name: "Brent Chadwick",
        title: "Director of Strategic Alignment & Synergy",
        description:
            "Aligning strategic outcomes with other strategically aligned outcomes.",
        image: "/images/brent.jpg"
    },
    {
    name: "Taylor Brooks",
    title: "Director of Emerging Possibilities",
    description:
        "Responsible for identifying opportunities that may or may not exist.",
    image: "/images/eli.jpg"
    },
    {
    name: "Jaylin Heffley",
    title: "VP of Strategic Coffee Optimization",
    description:
          "Dutiful in the artistry of optimizing coffee.",
    image: "/images/madison.jpg"
    }
];

const team = [
  {
    id: 1,
    name: "Blaine Sterling",
    title: "Chief Executive Officer",
    department: "Executive",
    status: "Active"
  },
  {
    id: 2,
    name: "Eli Mercer",
    title: "Senior Full-Stack Solutions Architect",
    department: "Development",
    status: "Active"
  },
  {
    id: 3,
    name: "Madison Vale",
    title: "Vice President of People, Culture & Human Optimization",
    department: "Human Optimization",
    status: "Active"
  },
  {
    id: 4,
    name: "Brent Chadwick",
    title: "Director of Strategic Alignment & Synergy",
    department: "Strategy",
    status: "Active"
  }
];

const services = [
  {
    id: 1,
    name: "AI Strategy",
    category: "Consulting"
  },
  {
    id: 2,
    name: "Digital Transformation",
    category: "Technology"
  },
  {
    id: 3,
    name: "Strategic Alignment",
    category: "Apparently a Service"
  },
  {
    id: 4,
    name: "Synergy Optimization",
    category: "Strategy"
  }
];

const app = express();
const PORT = 3000;

app.use(requestLogger);

app.set("view engine", "ejs");

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function requestLogger(req, res, next) {
    const time = new Date().toLocaleTimeString();

    console.log(
        `[Nexora] ${time} | ${req.method} ${req.path}`
    );

    next();
}

function managementAnnouncement(req, res, next) {
    res.locals.announcement =
        "Employee enthusiasm has increased by 300% according to our enthusiasm dashboard.";

    next();
}

function teamPageTracker(req, res, next) {
    console.log(
        "[Brent] Leadership directory engagement detected."
    );

    next();
}

app.use(managementAnnouncement);

app.use(express.urlencoded({ extended: false }));


app.use((req, res, next) => {
  console.log(`[NEXORA REQUEST MONITOR]${req.method} ${req.path}`);
  next();
});

app.use((req, res, next) => {
  console.log("Request passed the second checkpoint.");
  next();
});

app.use(express.static("public"));

// Casey finished the home route before the staffing "realignment."
app.get("/", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <h1>Welcome to Nexora Solutions</h1>
    <h2>Innovating Tomorrow. Today.</h2>
    <p>
    Nexora Solutions delivers forward-thinking technology
    solutions for organizations preparing for whatever
    management has decided the future looks like this week.
    </p>
    <h2>What We Do</h2>
    <ul>
      <li>Digital transformation</li>
      <li>AI-powered innovation</li>
      <li>Strategic optimization</li>
      <li>Cross-functional synergy</li>
    </ul>
    `);
});

// TODO: Casey was working here.
app.get("/about", (req, res) => {
  // Finish this route using the home route as a model.
  res.render("about", {
    pageTitle: "About Nexora",
    companyMessage: "Empowering innovation through strategic synergy.",
    activePage: "about"
});
});

// Route for services.
app.get("/services", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <p>
    We deliver scalable, AI-powered solutions that transform tomorrow's challenges into
    today's strategic opportunities.
    </p>
    `);
});

// Route for complaints.
app.get("/complaints", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <p>We want to hear your concerns and continuously build for a better tomorrow.</p>
    `);
});

// Innovation
app.get("/innovation", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <p>
    Nexora transforms emerging possibilities into scalable innovation ecosystems 
    designed for tomorrow's opportunities.
    </p>
    `);
});

// Careers
app.get("/careers", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <p>
    Join Nexora and become part of a future-focused culture where human potential 
    and intelligent systems grow together.
    </p>
    `);
});

// Synergy
app.get("/synergy", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <p>
    Synergy happens when aligned stakeholders leverage cross-functional momentum 
    toward shared strategic outcomes.
    </p>
    `);
});

// Leadership
app.get("/leadership", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <p>Meet the leadership team at Nexora Solutions.</p>
    `);
});

// Questions
app.get("/questions", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <h1>Have Questions for Us?</h1>
    <p>Submit questions and receive answers from the Nexora team.</p>
    <h2>Common Questions</h2>
      <ul>
        <li>When was Nexora Solutions founded?</li>
          <p>Nexora Solutions was founded in the year 2026.</p>
        <li>Who is currently the CEO of Nexora Solutions?</li>
          <p>At Nexora Solutions, the Chief Executive Officer is <strong>Blaine Sterling</strong>.</p>
      </ul>

    `);
})

// Team
app.get("/team", teamPageTracker, (req, res) => {
  res.render("team", {
        pageTitle: "Meet the Nexora Leadership Team",
        departmentMessage: "Innovation is our strategy. Alignment is our passion.",
        managementName: "Brent Chadwick",
        managementMessage: "Our alignment strategy is strategically aligned with our ongoing alignment initiatives.",
        employees: employees,
        activePage: "team"
      });
});

app.get("/api/team", (req, res) => {
  res.json(team);
});

app.get("/api/services", (req, res) => {
  res.json(services);
});

app.get("/request", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>Contact Nexora</title>
            <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
            <main>
                <section>
                    <h1>Strategic Service Experience
                    Optimization Request</h1>

                    <p>
                        Tell Nexora how we can help you
                        achieve your strategic objectives.
                    </p>

                    <form action="/request" method="POST">
                        <p>
                            <label for="name">Your Name</label><br>
                            <input type="text"
                                   id="name"
                                   name="name"
                                   required>
                        </p>

                        <p>
                            <label for="category">
                                Request Category
                            </label><br>

                            <select id="category"
                                    name="category"
                                    required>
                                <option value="">
                                    Select a category
                                </option>
                                <option value="General Question">
                                    General Question
                                </option>
                                <option value="Service Request">
                                    Service Request
                                </option>
                                <option value="Strategic Alignment">
                                    Strategic Alignment
                                </option>
                                <option value="Innovation Consultation">
                                    Innovation Consultation
                                </option>
                            </select>
                        </p>

                        <p>
                            <label for="message">
                                Your Message
                            </label><br>

                            <textarea id="message"
                                      name="message"
                                      rows="5"
                                      required></textarea>
                        </p>

                        <button type="submit">
                            Submit Request
                        </button>
                    </form>
                </section>
            </main>
        </body>
        </html>
    `);
});

app.post("/request", (req, res) => {
    const name = req.body.name;
    const category = req.body.category;
    const message = req.body.message;

    if (
        typeof name !== "string" ||
        typeof category !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !category.trim() ||
        !message.trim()
    ) {
        return res.status(400).send(
            "Please complete all required fields."
        );
    }

    console.log("New Nexora request received.");
    console.log("Category:", category);

    res.send(`
        <h1>Request Received</h1>

        <p>Thank you, ${escapeHTML(name)}!</p>

        <p>
            Your ${escapeHTML(category)}
            request has been received.
        </p>

        <p>
            A member of our strategic engagement team
            will review your request.
        </p>

        <a href="/request">Submit another request</a>
    `);
});

app.use((req, res) => {
    res.status(404).render("404", {
        pageTitle: "Page Not Found"
    });
});

app.use((err, req, res, next) => {
    console.error("[Nexora Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});

// TODO: Complete the missing value so the server knows which port to listen on.
app.listen(PORT, () => {
  console.log(`Nexora server running at http://localhost:${PORT}`);
});
