import { ADOPT_STUDENTS } from "@/data/home";

export function AdoptStudentSection() {
  return (
    <section className="section section-sand" id="adopt-student">
      <div className="container">
        <div className="adopt-head">
          <div>
            <span className="eyebrow">Adopt a Student</span>
            <h2>Sponsor a student&apos;s education journey</h2>
            <p>
              Choose a student to support through EduCARE. Your monthly
              contribution covers study allowances, books, and essential living
              costs.
            </p>
          </div>
          <div className="adopt-head-actions" />
        </div>

        <div className="student-grid">
          {ADOPT_STUDENTS.map((student) => (
            <article className="student-card" key={student.name}>
              <div className="student-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={student.image} alt={student.imageAlt} />
                <span className="student-level">{student.level}</span>
              </div>
              <div className="student-body">
                <h3>{student.name}</h3>
                <div className="student-meta">
                  <span>{student.course}</span>
                  <span>{student.location}</span>
                </div>
                <p className="student-bio">{student.bio}</p>
                <div className="student-need">
                  <span>Monthly support</span>
                  <strong>{student.need}</strong>
                </div>
                <a className="btn btn-warm" href="#contact">
                  Contact to Adopt
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
