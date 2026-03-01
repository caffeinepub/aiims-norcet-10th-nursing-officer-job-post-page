import BreakingNewsBar from './components/BreakingNewsBar';
import BreadcrumbNav from './components/BreadcrumbNav';
import HeroSection from './components/HeroSection';
import QuickHighlights from './components/QuickHighlights';
import ImportantDates from './components/ImportantDates';
import EligibilityCriteria from './components/EligibilityCriteria';
import VacancyDetails from './components/VacancyDetails';
import SelectionProcess from './components/SelectionProcess';
import ApplicationFee from './components/ApplicationFee';
import HowToApply from './components/HowToApply';
import ImportantLinks from './components/ImportantLinks';
import FAQSection from './components/FAQSection';
import RelatedJobs from './components/RelatedJobs';
import SiteFooter from './components/SiteFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Breaking News Bar */}
      <BreakingNewsBar />

      {/* Site Header */}
      <header className="bg-navy-800 text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <span className="text-navy-800 font-heading font-black text-sm leading-none">JI</span>
            </div>
            <div>
              <div className="font-heading font-bold text-lg leading-tight">JobsIndia</div>
              <div className="text-xs text-navy-200 leading-tight">Sarkari Naukri | Government Jobs</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
            <a href="#latest-jobs" className="text-navy-200 hover:text-white transition-colors">Latest Jobs</a>
            <a href="#admit-card" className="text-navy-200 hover:text-white transition-colors">Admit Card</a>
            <a href="#results" className="text-navy-200 hover:text-white transition-colors">Results</a>
            <a
              href="https://t.me/jobsindiaa_official"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-urgent text-white px-3 py-1.5 rounded-md text-xs font-bold hover:opacity-90 transition-opacity"
            >
              📢 Telegram
            </a>
          </nav>
        </div>
      </header>

      {/* Breadcrumb */}
      <BreadcrumbNav />

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <article itemScope itemType="https://schema.org/JobPosting">
          <HeroSection />
          <QuickHighlights />
          <ImportantDates />
          <EligibilityCriteria />
          <VacancyDetails />
          <SelectionProcess />
          <ApplicationFee />
          <HowToApply />
          <ImportantLinks />
          <FAQSection />
          <RelatedJobs />
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
