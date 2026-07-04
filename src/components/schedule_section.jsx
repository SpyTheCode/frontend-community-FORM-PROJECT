import "./css/schedule_section.css";

function ScheduleSection() {
  return (
    <section className="schedule-section">
      <h2>Schedule Preferences</h2>
      <p>Set your preferred registration date, time, and scheduling windows</p>
      <br /> <br />
      <div>
        <form onSubmit={handleSubmit}>
          <h3>Preferred registration date</h3>
          <input type="date" placeholder="" />
          <p>Registration window: 1 Jan – 31 Jan 2025</p> <br />
          <h3>Preferred time</h3>
          <input type="time" />
          Portal hours: 08:00 – 17:00 WAT <br />
          <h3>Registration Week </h3>
          <input type="week" />
          <p>Select the week you plan to register (Jan 2025)</p> <br />
          <h3>Registration Month</h3>
          <input type="week" />
          <p>Only January–February 2025 accepted</p> <br />
          <h3>Exact Registration Appointment</h3>
          <input type="datetime-local" />
          <p>
            Combine your preferred date and time for a specific registration slo
          </p>
          <h3>Quick slot suggestions</h3>
          <button type="submit">Confirm schedule</button>
          <button type="submit">Reset</button>
        </form>
      </div>
    </section>
  );
}

export default ScheduleSection;
