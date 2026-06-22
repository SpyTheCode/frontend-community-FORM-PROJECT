import WelcomeSection from './components/welcome_section'
import SignupSection from './components/signup_section'
import PersonalInfoSection from './components/perInfo_section'
import AcadInfoSection from './components/Acad_Info_section'
import CourseRegSection from './components/courseReg_section'
import ScheduleSection from './components/schedule_section'
import UploadSection from './components/upload_section'
import StatisticsSection from './components/statistics_section'
import ContactSection from './components/contact_section'
import AddInfoSection from './components/add_info_section'
import ReviewSection from './components/review_section'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:px-8">
        <WelcomeSection />
        <SignupSection />
        <PersonalInfoSection />
        <AcadInfoSection />
        <CourseRegSection />
        <ScheduleSection />
        <UploadSection />
        <StatisticsSection />
        <ContactSection />
        <AddInfoSection />
        <ReviewSection />
      </div>
    </div>
  )
}

export default App
