export const data = {
  // ---- USERS ----
  users: [
    // Admins
    {
      id: "u-admin-1",
      role: "admin",
      first_name: "Alice",
      last_name: "Nguyen",
      email: "alice.admin@example.com",
      created_at: "2025-07-01T15:00:00Z",
      tutors_managed: ["u-tutor-1", "u-tutor-2", "u-tutor-3"],
      time_zone: "America/Chicago",
      preferences: {
        quick_actions: ["home", "settings"]
      }
    },
    {
      id: "u-admin-2",
      role: "admin",
      first_name: "Brian",
      last_name: "Patel",
      email: "brian.admin@example.com",
      created_at: "2025-07-01T16:00:00Z",
      tutors_managed: ["u-tutor-4", "u-tutor-5"],
      time_zone: "America/Chicago",
      preferences: {
        quick_actions: ["home", "settings"]
      }
    },

    // Tutors
    {
      id: "u-tutor-1",
      role: "tutor",
      first_name: "John",
      last_name: "Martinez",
      email: "john.martinez@example.com",
      subjects: ["Math", "Physics"],
      hourly_rate: 70,
      created_at: "2025-07-05T18:00:00Z",
      time_zone: "America/Chicago",
      preferences: {
        quick_actions: ["home", "settings"]
      }
    },
    {
      id: "u-tutor-2",
      role: "tutor",
      first_name: "Lena",
      last_name: "Park",
      email: "lena.park@example.com",
      subjects: ["English", "History"],
      hourly_rate: 65,
      created_at: "2025-07-05T18:05:00Z",
      time_zone: "America/Chicago",
      preferences: {
        quick_actions: ["home", "settings"]
      }
    },
    {
      id: "u-tutor-3",
      role: "tutor",
      first_name: "Omar",
      last_name: "Hassan",
      email: "omar.hassan@example.com",
      subjects: ["Chemistry", "Biology"],
      hourly_rate: 75,
      created_at: "2025-07-05T18:10:00Z",
      time_zone: "America/Chicago",
      preferences: {
        quick_actions: ["home", "settings"]
      }
    },
    {
      id: "u-tutor-4",
      role: "tutor",
      first_name: "Priya",
      last_name: "Raman",
      email: "priya.raman@example.com",
      subjects: ["Computer Science", "Math"],
      hourly_rate: 80,
      created_at: "2025-07-05T18:15:00Z",
      time_zone: "America/Chicago",
      preferences: {
        quick_actions: ["home", "settings"]
      }
    },

    // Parents (10)
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `u-parent-${i + 1}`,
      role: "parent",
      first_name: [
        "Michael",
        "Aisha",
        "Carlos",
        "Jenna",
        "Fatima",
        "Robert",
        "Helen",
        "Ngoc",
        "Tom",
        "Sara"
      ][i],
      last_name: [
        "Chen",
        "Khan",
        "Diaz",
        "Miller",
        "Alami",
        "Rodgers",
        "Bauer",
        "Le",
        "Hughes",
        "Carter"
      ][i],
      email: `parent${i + 1}@example.com`,
      created_at: "2025-07-10T12:00:00Z",
      time_zone: "America/Chicago",
      preferences: {
        quick_actions: ["home", "settings"]
      }
    })),

    // Students (10) linked to parents
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `u-student-${i + 1}`,
      role: "student",
      first_name: [
        "Sophia",
        "Noah",
        "Liam",
        "Emma",
        "Olivia",
        "Mason",
        "Ava",
        "Ethan",
        "Isabella",
        "Lucas"
      ][i],
      last_name: [
        "Chen",
        "Khan",
        "Diaz",
        "Miller",
        "Alami",
        "Rodgers",
        "Bauer",
        "Le",
        "Hughes",
        "Carter"
      ][i],
      email: `student${i + 1}@example.com`,
      grade_level: [10, 11, 9, 8, 12, 10, 7, 9, 11, 8][i],
      parent_id: `u-parent-${i + 1}`,
      created_at: "2025-07-10T12:05:00Z",
      time_zone: "America/Chicago",
      preferences: {
        quick_actions: ["home", "settings"]
      }
    }))
  ],

  jobs: [
    {
      id: "job-1",
      tutor_id: "u-tutor-1", // John Martinez
      student_id: "u-student-1", // Sophia Chen
      subject: "Math",
      description: "Algebra II weekly support",
      plannedCadenceDays: 7,
      status: "ACTIVE",
      nextSessionDate: "2025-08-28T21:00:00Z",
      created_at: "2025-08-10T15:00:00Z",
    },
    {
      id: "job-2",
      tutor_id: "u-tutor-1",
      student_id: "u-student-2", // Noah Khan
      subject: "Physics",
      description: "Kinematics tutoring before midterms",
      plannedCadenceDays: 7,
      status: "ACTIVE",
      nextSessionDate: "2025-08-29T20:00:00Z",
      created_at: "2025-08-11T15:00:00Z",
    },
    {
      id: "job-3",
      tutor_id: "u-tutor-2", // Lena Park
      student_id: "u-student-3", // Liam Diaz
      subject: "English",
      description: "Essay writing coaching",
      plannedCadenceDays: 14,
      status: "ACTIVE",
      nextSessionDate: "2025-08-30T19:00:00Z",
      created_at: "2025-08-12T15:00:00Z",
    },
    {
      id: "job-4",
      tutor_id: "u-tutor-3", // Omar Hassan
      student_id: "u-student-4", // Emma Miller
      subject: "Biology",
      description: "Cell biology prep for unit test",
      plannedCadenceDays: 7,
      status: "ACTIVE",
      nextSessionDate: "2025-08-31T22:00:00Z",
      created_at: "2025-08-13T15:00:00Z",
    },

    // Admin 2's tutors & students
    {
      id: "job-5",
      tutor_id: "u-tutor-4", // Priya Raman
      student_id: "u-student-5", // Olivia Alami
      subject: "Computer Science",
      description: "Intro to algorithms",
      plannedCadenceDays: 10,
      status: "ACTIVE",
      nextSessionDate: "2025-08-29T21:00:00Z",
      created_at: "2025-08-14T15:00:00Z",
    },
    {
      id: "job-6",
      tutor_id: "u-tutor-5", // Ethan Walker
      student_id: "u-student-6", // Mason Rodgers
      subject: "SAT Prep",
      description: "SAT math practice",
      plannedCadenceDays: 7,
      status: "ACTIVE",
      nextSessionDate: "2025-08-28T18:00:00Z",
      created_at: "2025-08-15T15:00:00Z",
    },
    {
      id: "job-7",
      tutor_id: "u-tutor-5",
      student_id: "u-student-7", // Ava Bauer
      subject: "Math",
      description: "Geometry tutoring",
      plannedCadenceDays: 7,
      status: "ACTIVE",
      nextSessionDate: "2025-08-27T20:00:00Z",
      created_at: "2025-08-16T15:00:00Z",
    },
  ],

  // ---- TUTOR AVAILABILITY ----
  tutor_availability: [
    // weekly recurring blocks (weekday 0=Sun .. 6=Sat, times in local TZ)
    { id: "avail-1", tutor_id: "u-tutor-1", weekday: 1, start_local: "16:00", end_local: "19:00" },
    { id: "avail-2", tutor_id: "u-tutor-1", weekday: 3, start_local: "16:00", end_local: "19:00" },
    { id: "avail-3", tutor_id: "u-tutor-2", weekday: 2, start_local: "15:00", end_local: "18:00" },
    { id: "avail-4", tutor_id: "u-tutor-3", weekday: 4, start_local: "17:00", end_local: "20:00" },
    { id: "avail-5", tutor_id: "u-tutor-4", weekday: 1, start_local: "17:00", end_local: "21:00" },
    { id: "avail-6", tutor_id: "u-tutor-5", weekday: 0, start_local: "12:00", end_local: "16:00" }
  ],

  // ---- JOBS (Student↔Tutor on Subject) ----
  jobs: [
    { id: "job-1", student_id: "u-student-1", tutor_id: "u-tutor-1", subject: "Math", status: "ACTIVE", planned_cadence_days: 7, description: "Algebra II weekly", branch: "Main", created_at: "2025-07-20T15:00:00Z", next_session_date: "2025-08-24T21:00:00Z" },
    { id: "job-2", student_id: "u-student-2", tutor_id: "u-tutor-1", subject: "Physics", status: "ACTIVE", planned_cadence_days: 7, description: "Mechanics & kinematics", branch: "Main", created_at: "2025-07-22T15:00:00Z", next_session_date: "2025-08-23T20:00:00Z" },
    { id: "job-3", student_id: "u-student-3", tutor_id: "u-tutor-2", subject: "English", status: "ACTIVE", planned_cadence_days: 7, description: "Essay coaching", branch: "Main", created_at: "2025-07-25T15:00:00Z", next_session_date: "2025-08-22T22:00:00Z" },
    { id: "job-4", student_id: "u-student-4", tutor_id: "u-tutor-2", subject: "History", status: "ACTIVE", planned_cadence_days: 14, description: "US History review", branch: "Main", created_at: "2025-07-26T15:00:00Z", next_session_date: "2025-08-24T19:00:00Z" },
    { id: "job-5", student_id: "u-student-5", tutor_id: "u-tutor-3", subject: "Biology", status: "ACTIVE", planned_cadence_days: 7, description: "AP Bio concepts", branch: "Main", created_at: "2025-07-27T15:00:00Z", next_session_date: "2025-08-22T21:30:00Z" },
    { id: "job-6", student_id: "u-student-6", tutor_id: "u-tutor-3", subject: "Chemistry", status: "ACTIVE", planned_cadence_days: 7, description: "Stoichiometry focus", branch: "Main", created_at: "2025-07-28T15:00:00Z", next_session_date: "2025-08-23T21:00:00Z" },
    { id: "job-7", student_id: "u-student-7", tutor_id: "u-tutor-4", subject: "Computer Science", status: "ACTIVE", planned_cadence_days: 7, description: "Intro Python", branch: "Main", created_at: "2025-07-28T16:00:00Z", next_session_date: "2025-08-24T20:00:00Z" },
    { id: "job-8", student_id: "u-student-8", tutor_id: "u-tutor-4", subject: "Math", status: "ACTIVE", planned_cadence_days: 7, description: "Geometry proof practice", branch: "Main", created_at: "2025-07-29T15:00:00Z", next_session_date: "2025-08-22T23:00:00Z" },
    { id: "job-9", student_id: "u-student-9", tutor_id: "u-tutor-5", subject: "SAT Prep", status: "ACTIVE", planned_cadence_days: 7, description: "Math + Reading drills", branch: "Main", created_at: "2025-07-29T16:00:00Z", next_session_date: "2025-08-23T17:00:00Z" },
    { id: "job-10", student_id: "u-student-10", tutor_id: "u-tutor-5", subject: "Math", status: "ACTIVE", planned_cadence_days: 7, description: "Pre-Algebra foundations", branch: "Main", created_at: "2025-07-30T15:00:00Z", next_session_date: "2025-08-24T18:00:00Z" }
  ],

  // ---- SESSIONS (last 2 weeks, with variety of statuses) ----
  sessions: [
    // Completed sessions (UTC times)
    { id: "sess-1", job_id: "job-1", student_id: "u-student-1", tutor_id: "u-tutor-1", start_time: "2025-08-11T21:00:00Z", end_time: "2025-08-11T22:00:00Z", location: "online", status: "completed", notes: "Quadratic equations intro", zoom_meeting_id: "zoom-1001" },
    { id: "sess-2", job_id: "job-2", student_id: "u-student-2", tutor_id: "u-tutor-1", start_time: "2025-08-12T20:00:00Z", end_time: "2025-08-12T21:00:00Z", location: "online", status: "completed", notes: "Kinematics graphs", zoom_meeting_id: "zoom-1002" },
    { id: "sess-3", job_id: "job-3", student_id: "u-student-3", tutor_id: "u-tutor-2", start_time: "2025-08-13T22:00:00Z", end_time: "2025-08-13T23:00:00Z", location: "online", status: "completed", notes: "Thesis statements", zoom_meeting_id: "zoom-1003" },
    { id: "sess-4", job_id: "job-4", student_id: "u-student-4", tutor_id: "u-tutor-2", start_time: "2025-08-14T19:00:00Z", end_time: "2025-08-14T20:00:00Z", location: "online", status: "completed", notes: "Civil War causes", zoom_meeting_id: "zoom-1004" },
    { id: "sess-5", job_id: "job-5", student_id: "u-student-5", tutor_id: "u-tutor-3", start_time: "2025-08-15T21:30:00Z", end_time: "2025-08-15T22:30:00Z", location: "online", status: "completed", notes: "Cell respiration", zoom_meeting_id: "zoom-1005" },
    { id: "sess-6", job_id: "job-6", student_id: "u-student-6", tutor_id: "u-tutor-3", start_time: "2025-08-16T21:00:00Z", end_time: "2025-08-16T22:00:00Z", location: "online", status: "completed", notes: "Mole ratios practice", zoom_meeting_id: "zoom-1006" },
    { id: "sess-7", job_id: "job-7", student_id: "u-student-7", tutor_id: "u-tutor-4", start_time: "2025-08-17T20:00:00Z", end_time: "2025-08-17T21:30:00Z", location: "online", status: "completed", notes: "Python lists & loops", zoom_meeting_id: "zoom-1007" },
    { id: "sess-8", job_id: "job-8", student_id: "u-student-8", tutor_id: "u-tutor-4", start_time: "2025-08-18T23:00:00Z", end_time: "2025-08-19T00:00:00Z", location: "online", status: "completed", notes: "Triangle similarity", zoom_meeting_id: "zoom-1008" },
    { id: "sess-9", job_id: "job-9", student_id: "u-student-9", tutor_id: "u-tutor-5", start_time: "2025-08-19T17:00:00Z", end_time: "2025-08-19T18:30:00Z", location: "online", status: "completed", notes: "SAT Math: functions", zoom_meeting_id: "zoom-1009" },
    { id: "sess-10", job_id: "job-10", student_id: "u-student-10", tutor_id: "u-tutor-5", start_time: "2025-08-20T18:00:00Z", end_time: "2025-08-20T19:00:00Z", location: "online", status: "completed", notes: "Fractions & ratios", zoom_meeting_id: "zoom-1010" },

    // Non-completed edge cases
    { id: "sess-11", job_id: "job-1", student_id: "u-student-1", tutor_id: "u-tutor-1", start_time: "2025-08-21T21:00:00Z", end_time: "2025-08-21T22:00:00Z", location: "online", status: "canceled", notes: "Family conflict", zoom_meeting_id: "zoom-1011" },
    { id: "sess-12", job_id: "job-6", student_id: "u-student-6", tutor_id: "u-tutor-3", start_time: "2025-08-22T21:00:00Z", end_time: "2025-08-22T22:00:00Z", location: "online", status: "missed", notes: "Student no show", zoom_meeting_id: "zoom-1012" },

    // Scheduled/awaiting confirmation (still within the 2-week window end)
    { id: "sess-13", job_id: "job-2", student_id: "u-student-2", tutor_id: "u-tutor-1", start_time: "2025-08-23T20:00:00Z", end_time: "2025-08-23T21:00:00Z", location: "online", status: "scheduled", notes: "Projectile motion", zoom_meeting_id: "zoom-1013" },
    { id: "sess-14", job_id: "job-7", student_id: "u-student-7", tutor_id: "u-tutor-4", start_time: "2025-08-24T20:00:00Z", end_time: "2025-08-24T21:00:00Z", location: "online", status: "scheduled", notes: "Functions & dicts", zoom_meeting_id: "zoom-1014" }
  ],

  // ---- ZOOM RECORDINGS / WEBHOOKS ----
  recordings: [
    // Only for completed ones
    { id: "rec-1", session_id: "sess-1", meeting_id: "zoom-1001", recording_url: "https://zoom.example.com/rec/1001", transcript: "Intro to quadratics...", duration_seconds: 3600, created_at: "2025-08-11T22:20:00Z" },
    { id: "rec-2", session_id: "sess-2", meeting_id: "zoom-1002", recording_url: "https://zoom.example.com/rec/1002", transcript: "Velocity vs time...", duration_seconds: 3550, created_at: "2025-08-12T21:20:00Z" },
    { id: "rec-3", session_id: "sess-3", meeting_id: "zoom-1003", recording_url: "https://zoom.example.com/rec/1003", transcript: "Thesis building steps...", duration_seconds: 3600, created_at: "2025-08-13T23:20:00Z" },
    { id: "rec-4", session_id: "sess-4", meeting_id: "zoom-1004", recording_url: "https://zoom.example.com/rec/1004", transcript: "Civil War discussion...", duration_seconds: 3600, created_at: "2025-08-14T20:20:00Z" },
    { id: "rec-5", session_id: "sess-5", meeting_id: "zoom-1005", recording_url: "https://zoom.example.com/rec/1005", transcript: "ATP and NADH...", duration_seconds: 3600, created_at: "2025-08-15T22:50:00Z" },
    { id: "rec-6", session_id: "sess-6", meeting_id: "zoom-1006", recording_url: "https://zoom.example.com/rec/1006", transcript: "Stoichiometry worked problems...", duration_seconds: 3600, created_at: "2025-08-16T22:20:00Z" },
    { id: "rec-7", session_id: "sess-7", meeting_id: "zoom-1007", recording_url: "https://zoom.example.com/rec/1007", transcript: "Lists, loops, slicing...", duration_seconds: 5400, created_at: "2025-08-17T21:40:00Z" },
    { id: "rec-8", session_id: "sess-8", meeting_id: "zoom-1008", recording_url: "https://zoom.example.com/rec/1008", transcript: "AA similarity, ratios...", duration_seconds: 3600, created_at: "2025-08-19T00:20:00Z" },
    { id: "rec-9", session_id: "sess-9", meeting_id: "zoom-1009", recording_url: "https://zoom.example.com/rec/1009", transcript: "Functions and graphs...", duration_seconds: 5400, created_at: "2025-08-19T18:50:00Z" },
    { id: "rec-10", session_id: "sess-10", meeting_id: "zoom-1010", recording_url: "https://zoom.example.com/rec/1010", transcript: "Fractions strategies...", duration_seconds: 3600, created_at: "2025-08-20T19:20:00Z" }
  ],
  zoom_webhooks: [
    // Minimal lineage for a couple sessions
    { id: "zwh-1", type: "meeting.started", meeting_id: "zoom-1001", session_id: "sess-1", received_at: "2025-08-11T21:00:10Z" },
    { id: "zwh-2", type: "recording.completed", meeting_id: "zoom-1001", session_id: "sess-1", received_at: "2025-08-11T22:05:00Z" },
    { id: "zwh-3", type: "meeting.ended", meeting_id: "zoom-1001", session_id: "sess-1", received_at: "2025-08-11T22:00:05Z" }
  ],

  // ---- AI SUMMARIES (one per completed session) ----
  ai_summaries: [
    {
      id: "ais-1",
      session_id: "sess-1",
      key_points: ["Quadratic formula concept", "Factoring warm-up", "Word problem setup"],
      tags: ["Math", "Quadratics", "Homework"],
      summary_text:
        "Student reviewed factoring and was introduced to the quadratic formula with scaffolded examples. Confidence improved after guided practice. Next time: graphing parabolas.",
      created_at: "2025-08-11T22:30:00Z"
    },
    {
      id: "ais-2",
      session_id: "sess-2",
      key_points: ["Velocity-time graphs", "Area under curve = displacement"],
      tags: ["Physics", "Kinematics"],
      summary_text:
        "Focused on interpreting v–t graphs and connecting slope/area to acceleration/displacement. Assigned two practice problems with units emphasis.",
      created_at: "2025-08-12T21:30:00Z"
    },
    { id: "ais-3", session_id: "sess-3", key_points: ["Thesis clarity", "Topic sentences"], tags: ["English", "Writing"], summary_text: "Drafted stronger thesis statements and structured a 5-paragraph outline. Next: evidence integration.", created_at: "2025-08-13T23:30:00Z" },
    { id: "ais-4", session_id: "sess-4", key_points: ["Causes taxonomy", "Primary vs secondary sources"], tags: ["History"], summary_text: "Mapped political/economic/social causes with timeline anchors. Plan DBQ practice next session.", created_at: "2025-08-14T20:30:00Z" },
    { id: "ais-5", session_id: "sess-5", key_points: ["Glycolysis vs Krebs", "Electron transport"], tags: ["Biology"], summary_text: "Compared energy yields; clarified oxygen’s role. Quiz next time.", created_at: "2025-08-15T22:55:00Z" },
    { id: "ais-6", session_id: "sess-6", key_points: ["Mole ratios", "Limiting reagent"], tags: ["Chemistry"], summary_text: "Solved multi-step stoichiometry; identified common traps in unit conversion.", created_at: "2025-08-16T22:30:00Z" },
    { id: "ais-7", session_id: "sess-7", key_points: ["Lists", "For loops", "Slicing"], tags: ["CS", "Python"], summary_text: "Built a simple grading script. Next: functions and dicts.", created_at: "2025-08-17T21:45:00Z" },
    { id: "ais-8", session_id: "sess-8", key_points: ["AA similarity", "Proportions"], tags: ["Math", "Geometry"], summary_text: "Proved similarity; applied to missing side problems.", created_at: "2025-08-19T00:25:00Z" },
    { id: "ais-9", session_id: "sess-9", key_points: ["Functions", "Piecewise graphs"], tags: ["SAT", "Math"], summary_text: "Targeted function transformations; timed drills improved pacing.", created_at: "2025-08-19T19:00:00Z" },
    { id: "ais-10", session_id: "sess-10", key_points: ["Ratios", "Equivalent fractions"], tags: ["Math"], summary_text: "Used visual models to stabilize fraction sense. Practice set attached.", created_at: "2025-08-20T19:25:00Z" }
  ],

  // ---- TUTOR POST-SESSION REVIEWS (hard gate) ----
  session_reviews: [
    { id: "rev-1", session_id: "sess-1", tutor_id: "u-tutor-1", content_covered: "Factoring to prep for quadratics", homework_assigned: "Worksheet: factoring set A", next_focus: "Graphing parabolas", submitted_at: "2025-08-11T22:10:00Z", status: "on_time" },
    { id: "rev-2", session_id: "sess-2", tutor_id: "u-tutor-1", content_covered: "v–t graphs; displacement from area", homework_assigned: "Kinematics #4–6", next_focus: "Projectiles", submitted_at: "2025-08-12T21:10:00Z", status: "on_time" },
    { id: "rev-3", session_id: "sess-3", tutor_id: "u-tutor-2", content_covered: "Thesis practice", homework_assigned: "Outline body paragraphs", next_focus: "Evidence and citations", submitted_at: "2025-08-13T23:05:00Z", status: "on_time" },
    { id: "rev-4", session_id: "sess-4", tutor_id: "u-tutor-2", content_covered: "Civil War causes", homework_assigned: "DBQ prompt 1 planning", next_focus: "Source analysis", submitted_at: "2025-08-14T20:05:00Z", status: "on_time" },
    { id: "rev-5", session_id: "sess-5", tutor_id: "u-tutor-3", content_covered: "Respiration pathways", homework_assigned: "Quiz prep sheet", next_focus: "Photosynthesis", submitted_at: "2025-08-15T22:40:00Z", status: "on_time" },
    { id: "rev-6", session_id: "sess-6", tutor_id: "u-tutor-3", content_covered: "Stoichiometry sets", homework_assigned: "Practice B #1–5", next_focus: "Limiting reagents", submitted_at: "2025-08-16T22:05:00Z", status: "on_time" },
    { id: "rev-7", session_id: "sess-7", tutor_id: "u-tutor-4", content_covered: "Lists & loops", homework_assigned: "Build a frequency counter", next_focus: "Functions & dicts", submitted_at: "2025-08-17T21:10:00Z", status: "on_time" },
    { id: "rev-8", session_id: "sess-8", tutor_id: "u-tutor-4", content_covered: "Triangle similarity", homework_assigned: "Similarity problem set", next_focus: "Trigonometry intro", submitted_at: "2025-08-19T00:05:00Z", status: "on_time" },
    { id: "rev-9", session_id: "sess-9", tutor_id: "u-tutor-5", content_covered: "Functions | SAT", homework_assigned: "SAT practice test section 3", next_focus: "Reading traps", submitted_at: "2025-08-19T18:40:00Z", status: "on_time" },
    { id: "rev-10", session_id: "sess-10", tutor_id: "u-tutor-5", content_covered: "Fractions & ratios", homework_assigned: "Practice set (attached)", next_focus: "Decimals & percents", submitted_at: "2025-08-20T19:05:00Z", status: "on_time" }
  ],

  // ---- SURVEYS (student/parent/tutor sentiment) ----
  surveys: [
    // student & parent post-session for a few sessions; 0–1 normalized
    { id: "srv-1", role: "student", session_id: "sess-1", responses: { effort: 0.8, clarity: 0.9, confidence: 0.75 }, submitted_at: "2025-08-11T23:00:00Z" },
    { id: "srv-2", role: "parent", session_id: "sess-1", responses: { satisfaction: 0.9, scheduling_ease: 0.8 }, submitted_at: "2025-08-12T00:00:00Z" },
    { id: "srv-3", role: "student", session_id: "sess-2", responses: { effort: 0.7, clarity: 0.85, confidence: 0.7 }, submitted_at: "2025-08-12T22:00:00Z" },
    { id: "srv-4", role: "tutor", session_id: "sess-2", responses: { engagement: 0.8, conditions: 0.9 }, submitted_at: "2025-08-12T22:05:00Z" },
    { id: "srv-5", role: "student", session_id: "sess-7", responses: { effort: 0.9, clarity: 0.95, confidence: 0.85 }, submitted_at: "2025-08-17T22:00:00Z" }
  ],

  // ---- ATTACHMENTS (quizzes, practice, materials) ----
  attachments: [
    { id: "att-1", uploader_id: "u-student-1", student_id: "u-student-1", file_name: "AlgebraQuiz1.pdf", file_type: "application/pdf", subject: "Math", score: 82, uploaded_at: "2025-08-12T01:00:00Z", job_id: "job-1" },
    { id: "att-2", uploader_id: "u-parent-1", student_id: "u-student-1", file_name: "GradeReport_Q3.jpg", file_type: "image/jpeg", subject: "Math", score: null, uploaded_at: "2025-08-12T01:10:00Z", job_id: "job-1" },
    { id: "att-3", uploader_id: "u-tutor-5", student_id: "u-student-10", file_name: "Fractions_Practice_Set.docx", file_type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", subject: "Math", score: null, uploaded_at: "2025-08-20T19:10:00Z", job_id: "job-10", session_id: "sess-10" }
  ],

  // ---- STUDENT OUTCOMES (derived metrics from attachments) ----
  student_outcomes: [
    { id: "out-1", student_id: "u-student-1", subject: "Math", score_type: "quiz", score_value: 82, date: "2025-08-12", baseline: 75, latest: 82, velocity_per_30d: 6.0, milestones: ["Passed 80%"] }
  ],

  // ---- PACKAGES & BILLING (hours/credits) ----
  packages: [
    { id: "pkg-1", student_id: "u-student-1", hours_purchased: 10, hours_used: 2, rate: 70, status: "ACTIVE", purchased_at: "2025-08-10T14:00:00Z" },
    { id: "pkg-2", student_id: "u-student-2", hours_purchased: 12, hours_used: 1, rate: 70, status: "ACTIVE", purchased_at: "2025-08-10T14:05:00Z" },
    { id: "pkg-3", student_id: "u-student-3", hours_purchased: 8, hours_used: 1, rate: 65, status: "ACTIVE", purchased_at: "2025-08-10T14:10:00Z" },
    { id: "pkg-4", student_id: "u-student-4", hours_purchased: 8, hours_used: 1, rate: 65, status: "ACTIVE", purchased_at: "2025-08-10T14:15:00Z" },
    { id: "pkg-5", student_id: "u-student-5", hours_purchased: 10, hours_used: 1, rate: 75, status: "ACTIVE", purchased_at: "2025-08-10T14:20:00Z" },
    { id: "pkg-6", student_id: "u-student-6", hours_purchased: 10, hours_used: 1, rate: 75, status: "ACTIVE", purchased_at: "2025-08-10T14:25:00Z" },
    { id: "pkg-7", student_id: "u-student-7", hours_purchased: 12, hours_used: 1.5, rate: 80, status: "ACTIVE", purchased_at: "2025-08-10T14:30:00Z" },
    { id: "pkg-8", student_id: "u-student-8", hours_purchased: 10, hours_used: 1, rate: 80, status: "ACTIVE", purchased_at: "2025-08-10T14:35:00Z" },
    { id: "pkg-9", student_id: "u-student-9", hours_purchased: 15, hours_used: 1.5, rate: 85, status: "ACTIVE", purchased_at: "2025-08-10T14:40:00Z" },
    { id: "pkg-10", student_id: "u-student-10", hours_purchased: 8, hours_used: 1, rate: 85, status: "ACTIVE", purchased_at: "2025-08-10T14:45:00Z" }
  ],

  // ---- HEALTH ENGINE (Stable / Volatile / At-Risk / Going Cold) ----
  job_health: [
    { id: "hlth-1", job_id: "job-1", bucket: "Stable", reasons: ["On cadence"], last_computed_at: "2025-08-22T06:00:00Z", time_to_resolution_days: 0 },
    { id: "hlth-2", job_id: "job-6", bucket: "Volatile", reasons: ["Missed session 2025-08-22"], last_computed_at: "2025-08-23T06:00:00Z", time_to_resolution_days: 3 },
    { id: "hlth-3", job_id: "job-4", bucket: "Stable", reasons: ["Review on time"], last_computed_at: "2025-08-22T06:00:00Z", time_to_resolution_days: 0 }
  ],

  // ---- STUDENT HEALTH CARDS ----
  student_health_cards: [
    { id: "hc-1", student_id: "u-student-1", student_name: "Sophia Chen", class: "Grade 10", status: "Stable", recent_sessions: 3, engagement_score: 85, alerts: 0, health_score: 88, notifications: [], sessions_remaining: 7, tutor_name: "John Martinez", tutor_department: "Math", parent_name: "Jennifer Chen", student_health_score: 88, tutor_health_score: 92, parent_health_score: 85 },
    { id: "hc-2", student_id: "u-student-2", student_name: "Noah Khan", class: "Grade 11", status: "Volatile", recent_sessions: 2, engagement_score: 65, alerts: 1, health_score: 62, notifications: ["2 missed sessions"], sessions_remaining: 3, tutor_name: "John Martinez", tutor_department: "Physics", parent_name: "Ahmed Khan", student_health_score: 62, tutor_health_score: 75, parent_health_score: 68 },
    { id: "hc-3", student_id: "u-student-3", student_name: "Liam Diaz", class: "Grade 9", status: "Stable", recent_sessions: 4, engagement_score: 92, alerts: 0, health_score: 94, notifications: [], sessions_remaining: 10, tutor_name: "Lena Park", tutor_department: "English", parent_name: "Maria Diaz", student_health_score: 94, tutor_health_score: 89, parent_health_score: 91 },
    { id: "hc-4", student_id: "u-student-4", student_name: "Emma Miller", class: "Grade 8", status: "At-Risk", recent_sessions: 1, engagement_score: 45, alerts: 2, health_score: 38, notifications: ["3 missed sessions", "Missing assignment X"], sessions_remaining: 1, tutor_name: "Lena Park", tutor_department: "History", parent_name: "Robert Miller", student_health_score: 38, tutor_health_score: 55, parent_health_score: 42 },
    { id: "hc-5", student_id: "u-student-5", student_name: "Olivia Alami", class: "Grade 12", status: "Stable", recent_sessions: 5, engagement_score: 88, alerts: 0, health_score: 91, notifications: [], sessions_remaining: 12, tutor_name: "Omar Hassan", tutor_department: "Biology", parent_name: "Fatima Alami", student_health_score: 91, tutor_health_score: 87, parent_health_score: 88 },
    { id: "hc-6", student_id: "u-student-6", student_name: "Mason Rodgers", class: "Grade 10", status: "Volatile", recent_sessions: 2, engagement_score: 58, alerts: 1, health_score: 55, notifications: ["Missing assignment Y"], sessions_remaining: 4, tutor_name: "Omar Hassan", tutor_department: "Chemistry", parent_name: "Sarah Rodgers", student_health_score: 55, tutor_health_score: 72, parent_health_score: 61 },
    { id: "hc-7", student_id: "u-student-7", student_name: "Ava Bauer", class: "Grade 7", status: "Stable", recent_sessions: 3, engagement_score: 90, alerts: 0, health_score: 93, notifications: [], sessions_remaining: 8, tutor_name: "Priya Raman", tutor_department: "Computer Science", parent_name: "Michael Bauer", student_health_score: 93, tutor_health_score: 90, parent_health_score: 89 },
    { id: "hc-8", student_id: "u-student-8", student_name: "Ethan Le", class: "Grade 9", status: "Stable", recent_sessions: 4, engagement_score: 82, alerts: 0, health_score: 85, notifications: ["1 missed session"], sessions_remaining: 6, tutor_name: "Priya Raman", tutor_department: "Math", parent_name: "Lisa Le", student_health_score: 85, tutor_health_score: 88, parent_health_score: 83 }
  ],

  // ---- CRITICAL ACTIONS ----
  critical_actions: [
    { id: "ca-1", label: "Larry M. has missed 2 sessions", type: "student", target_id: "u-student-9", action_type: "Communication", action_label: "Message tutor", urgency: "high", tutor_name: "John Martinez", overview_type: "Student", name: "Larry M.", risk_description: "Missed 2 Sessions", suggested_action: "Message tutor" },
    { id: "ca-2", label: "Marina has not submitted post-session report", type: "tutor", target_id: "u-tutor-1", action_type: "Communication", action_label: "Nudge Marina", urgency: "medium", tutor_name: "Marina", overview_type: "Tutor", name: "Marina", risk_description: "Not submitted post-session report", suggested_action: "Nudge Marina" },
    { id: "ca-3", label: "3 new tutor applications", type: "page", target_id: "/admin/applications", action_type: "Tasks", action_label: "Review Applications", urgency: "low", tutor_name: null, overview_type: "Task", name: "Applications", risk_description: "3 new applications", suggested_action: "Review Applications" },
    { id: "ca-4", label: "Sarah Chen needs immediate attention", type: "student", target_id: "u-student-10", action_type: "Communication", action_label: "Contact parent", urgency: "high", tutor_name: "Lena Park", overview_type: "Student", name: "Sarah Chen", risk_description: "Needs immediate attention", suggested_action: "Contact parent" },
    { id: "ca-5", label: "Payment overdue for job-7", type: "page", target_id: "/admin/billing", action_type: "Billings", action_label: "Review billing", urgency: "medium", tutor_name: "Omar Hassan", overview_type: "Billing", name: "Job-7", risk_description: "Payment overdue", suggested_action: "Review billing" },
    { id: "ca-6", label: "Session rescheduled request pending", type: "page", target_id: "/admin/schedule", action_type: "Schedule", action_label: "Review schedule", urgency: "low", tutor_name: "Priya Raman", overview_type: "Schedule", name: "Session Request", risk_description: "Rescheduled request pending", suggested_action: "Review schedule" }
  ],

  // ---- RECOMMENDED ITEMS ----
  recommended_items: [
    { id: "rec-1", label: "Schedule follow-up session", action_type: "Schedule", action_label: "Schedule" },
    { id: "rec-2", label: "Review student progress report", action_type: "Reports", action_label: "View Report" },
    { id: "rec-3", label: "Send encouragement message", action_type: "Communication", action_label: "Send Message" }
  ],

  // ---- POSITIVE TRENDS ----
  positive_trends: [
    "Haven't missed a session in 5 weeks",
    "Engagement score increased by 15% this month",
    "Consistently submitting assignments on time"
  ],

  // ---- UPLOADED DOCUMENTS ----
  uploaded_documents: [
    { id: "doc-1", name: "Homework 1" },
    { id: "doc-2", name: "Homework 2" },
    { id: "doc-3", name: "Homework 3" },
    { id: "doc-4", name: "Homework 4" }
  ],

  // ---- RECENT ACTIVITIES ----
  recent_activities: [
    { id: "ra-1", description: "New tutor application submitted by Sarah Chen", timestamp: "2025-01-20T14:30:00Z", type: "application" },
    { id: "ra-2", description: "Session completed: Emma Wilson with Dr. James", timestamp: "2025-01-20T13:15:00Z", type: "session" },
    { id: "ra-3", description: "Payment processed for job-5", timestamp: "2025-01-20T12:45:00Z", type: "payment" },
    { id: "ra-4", description: "Tutor profile updated: Michael Brown", timestamp: "2025-01-20T11:20:00Z", type: "profile" },
    { id: "ra-5", description: "New message from parent: Jennifer Martinez", timestamp: "2025-01-20T10:10:00Z", type: "message" },
    { id: "ra-6", description: "Session scheduled: Lucas Garcia with Dr. James", timestamp: "2025-01-20T09:30:00Z", type: "session" },
    { id: "ra-7", description: "Report submitted: Post-session report for job-3", timestamp: "2025-01-20T08:15:00Z", type: "report" },
    { id: "ra-8", description: "Tutor application approved: David Kim", timestamp: "2025-01-19T16:45:00Z", type: "application" },
    { id: "ra-9", description: "Billing statement generated for January", timestamp: "2025-01-19T15:00:00Z", type: "billing" },
    { id: "ra-10", description: "Session cancelled: Olivia Taylor with Dr. James", timestamp: "2025-01-19T14:20:00Z", type: "session" }
  ],

  // ---- ALERTS / NUDGES ----
  alerts: [
    { id: "alrt-1", severity: "warning", type: "NO_NEXT_SESSION", job_id: "job-3", created_at: "2025-08-20T12:00:00Z", state: "open", suggested_action: "Schedule next session within 48h" },
    { id: "alrt-2", severity: "error", type: "REVIEW_LATE", session_id: "sess-6", created_at: "2025-08-16T22:10:00Z", state: "resolved", resolved_at: "2025-08-16T22:12:00Z" },
    { id: "alrt-3", severity: "error", type: "SESSION_MISSED", session_id: "sess-12", created_at: "2025-08-22T21:10:00Z", state: "open" }
  ],

  // ---- CONTRACTS & POLICIES ----
  contracts: [
    { id: "ctr-1", name: "Tutor Agreement", version: "1.0.0", audience: "tutor", uploaded_at: "2025-07-01T12:00:00Z" },
    { id: "ctr-2", name: "Parent Services", version: "1.1.0", audience: "parent", uploaded_at: "2025-07-01T12:10:00Z" }
  ],
  contract_acceptances: [
    { id: "acc-1", contract_id: "ctr-1", user_id: "u-tutor-1", accepted_at: "2025-07-06T10:00:00Z", device_fingerprint: "fp-t1" },
    { id: "acc-2", contract_id: "ctr-1", user_id: "u-tutor-2", accepted_at: "2025-07-06T10:05:00Z", device_fingerprint: "fp-t2" },
    { id: "acc-3", contract_id: "ctr-2", user_id: "u-parent-1", accepted_at: "2025-07-10T13:00:00Z", device_fingerprint: "fp-p1" }
  ],

  // ---- RESOURCES LIBRARY ----
  resources: [
    { id: "res-1", title: "Tutor Handbook", audience: ["tutor"], tags: ["handbook"], url: "/static/resources/tutor_handbook.pdf", uploaded_at: "2025-07-05T12:00:00Z" },
    { id: "res-2", title: "Parent Onboarding", audience: ["parent"], tags: ["onboarding"], url: "/static/resources/parent_onboarding.pdf", uploaded_at: "2025-07-05T12:05:00Z" }
  ],
  resource_feedback: [
    { id: "rfb-1", resource_id: "res-2", user_id: "u-parent-1", helpful: true, comment: "Clear and concise", submitted_at: "2025-08-11T12:00:00Z" }
  ],

  // ---- MESSAGING (job / session context) ----
  messages: [
    { id: "msg-1", sender_id: "u-tutor-1", recipient_id: "u-parent-1", job_id: "job-1", session_id: "sess-1", body: "Great first session! Homework attached.", sent_at: "2025-08-11T22:12:00Z", delivery_status: "delivered" },
    { id: "msg-2", sender_id: "u-parent-1", recipient_id: "u-tutor-1", job_id: "job-1", session_id: "sess-1", body: "Thanks! We’ll complete it by Friday.", sent_at: "2025-08-11T22:25:00Z", delivery_status: "read" },
    { id: "msg-3", sender_id: "u-admin-1", recipient_id: "u-tutor-3", job_id: null, session_id: null, body: "Reminder: submit reviews within 30 mins.", sent_at: "2025-08-16T20:00:00Z", delivery_status: "delivered" }
  ],

  // ---- REPORTS (cached widgets metadata; illustrative) ----
  reports: [
    { id: "rpt-1", name: "Weekly Overview", filters: { branch: "Main", date_from: "2025-08-10", date_to: "2025-08-24" }, generated_at: "2025-08-24T12:00:00Z", kpis: { sessions_completed: 10, sessions_missed: 1, reviews_on_time_pct: 100 } }
  ],

  // ---- AVAILABILITY SUGGESTIONS (system generated) ----
  availability_suggestions: [
    { id: "sug-1", job_id: "job-2", tutor_id: "u-tutor-1", proposed_start: "2025-08-23T20:00:00Z", proposed_end: "2025-08-23T21:00:00Z", status: "proposed" },
    { id: "sug-2", job_id: "job-7", tutor_id: "u-tutor-4", proposed_start: "2025-08-24T20:00:00Z", proposed_end: "2025-08-24T21:00:00Z", status: "proposed" }
  ],

  // ---- EVENT STREAM (lineage/debug) ----
  events: [
    { id: "evt-1", type: "SESSION_SCHEDULED", session_id: "sess-1", occurred_at: "2025-08-10T18:00:00Z", actor_id: "u-admin-1" },
    { id: "evt-2", type: "ZOOM_ENDED", session_id: "sess-1", occurred_at: "2025-08-11T22:00:05Z", actor_id: "system" },
    { id: "evt-3", type: "RECORDING_READY", session_id: "sess-1", occurred_at: "2025-08-11T22:20:00Z", actor_id: "system" },
    { id: "evt-4", type: "AI_SUMMARY_READY", session_id: "sess-1", occurred_at: "2025-08-11T22:30:00Z", actor_id: "system" },
    { id: "evt-5", type: "REVIEW_SUBMITTED", session_id: "sess-1", occurred_at: "2025-08-11T22:10:00Z", actor_id: "u-tutor-1" },
    { id: "evt-6", type: "SURVEY_SUBMITTED", session_id: "sess-1", occurred_at: "2025-08-11T23:00:00Z", actor_id: "u-student-1" },
    { id: "evt-7", type: "ATTACHMENT_UPLOADED", session_id: "sess-10", occurred_at: "2025-08-20T19:10:00Z", actor_id: "u-tutor-5" },
    { id: "evt-8", type: "HEALTH_RECOMPUTED", job_id: "job-6", occurred_at: "2025-08-23T06:00:00Z", actor_id: "system" },
    { id: "evt-9", type: "ALERT_EMITTED", session_id: "sess-12", occurred_at: "2025-08-22T21:10:00Z", actor_id: "system" },
    { id: "evt-10", type: "PACKAGE_UPDATED", job_id: "job-10", occurred_at: "2025-08-20T19:05:00Z", actor_id: "system" }
  ]
};
