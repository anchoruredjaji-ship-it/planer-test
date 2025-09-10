import { useState } from "react";
import { LeftSidebar } from "./components/LeftSidebar";
import { RightSidebar } from "./components/RightSidebar";
import { WeeklyView } from "./components/WeeklyView";
import { MonthlyView } from "./components/MonthlyView";
import { WorkerModal } from "./components/WorkerModal";
import { AddWorkerForm } from "./components/AddWorkerForm";
import { ExportDialog } from "./components/ExportDialog";
import { getCurrentWeek, getYearWeeks, filterWeeksByMonth } from "./utils/dateUtils";

// Mock data for demonstration
const initialWorkers = [
  {
    id: "1",
    name: "Marko Petrović",
    initials: "MP",
    position: "Frontend Developer",
    vacationDays: { total: 21, used: 5 },
    freeDays: { total: 5, used: 1 },
    sickDays: 2
  },
  {
    id: "2", 
    name: "Ana Jovanović",
    initials: "AJ",
    position: "UI/UX Designer",
    vacationDays: { total: 21, used: 8 },
    freeDays: { total: 5, used: 2 },
    sickDays: 0
  },
  {
    id: "3",
    name: "Stefan Nikolić",
    initials: "SN",
    position: "Backend Developer", 
    vacationDays: { total: 21, used: 3 },
    freeDays: { total: 5, used: 0 },
    sickDays: 1
  }
];

export default function App() {
  const currentYear = new Date().getFullYear();
  const currentWeek = getCurrentWeek();

  // State
  const [viewType, setViewType] = useState("weekly");
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedWeek, setSelectedWeek] = useState(currentWeek);
  const [selectedMonth, setSelectedMonth] = useState("Svi meseci");
  const [workers, setWorkers] = useState(initialWorkers);
  const [schedule, setSchedule] = useState({});
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [isWorkerModalOpen, setIsWorkerModalOpen] = useState(false);
  const [isAddWorkerFormOpen, setIsAddWorkerFormOpen] = useState(false);
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false);

  // Calculate available weeks for the selected year and month
  const allWeeks = getYearWeeks(selectedYear);
  const filteredWeeks = filterWeeksByMonth(allWeeks, selectedMonth);

  // Handlers
  const handleYearChange = (year) => {
    setSelectedYear(year);
    // Reset to current week of new year, or first available week
    const newYearWeeks = getYearWeeks(year);
    const currentWeekInNewYear = getCurrentWeek();
    const availableWeek = newYearWeeks.find(w => w.weekNumber === currentWeekInNewYear) 
      ? currentWeekInNewYear 
      : newYearWeeks[0]?.weekNumber || 1;
    setSelectedWeek(availableWeek);
  };

  const handleMonthChange = (month) => {
    setSelectedMonth(month);
    // When month changes, select first available week in that month
    const monthWeeks = filterWeeksByMonth(allWeeks, month);
    if (monthWeeks.length > 0) {
      const currentWeekInMonth = monthWeeks.find(w => w.weekNumber === selectedWeek);
      if (!currentWeekInMonth) {
        setSelectedWeek(monthWeeks[0].weekNumber);
      }
    }
  };

  const handleScheduleChange = (workerId, dateKey, scheduleData) => {
    setSchedule(prev => {
      const currentEntry = prev[workerId]?.[dateKey] || { status: "work" };
      const updatedSchedule = {
        ...prev,
        [workerId]: {
          ...prev[workerId],
          [dateKey]: { ...currentEntry, ...scheduleData }
        }
      };

      // Update worker stats by recalculating from entire schedule
      setWorkers(prevWorkers => 
        prevWorkers.map(worker => {
          if (worker.id === workerId) {
            const updatedWorker = { ...worker };
            const workerSchedule = updatedSchedule[workerId] || {};
            
            // Count all vacation, sick, free days, and non-working days from the entire schedule
            let vacationCount = 0;
            let sickCount = 0;
            let freeDayCount = 0;
            
            Object.values(workerSchedule).forEach(daySchedule => {
              if (daySchedule.status === "vacation") vacationCount++;
              if (daySchedule.status === "sick") sickCount++;
              if (daySchedule.status === "free-day") freeDayCount++;
              // Note: non-working days don't count against vacation/sick/free time
            });
            
            updatedWorker.vacationDays.used = vacationCount;
            updatedWorker.sickDays = sickCount;
            updatedWorker.freeDays.used = freeDayCount;
            
            return updatedWorker;
          }
          return worker;
        })
      );

      return updatedSchedule;
    });
  };

  const handleWorkerClick = (worker) => {
    setSelectedWorker(worker);
    setIsWorkerModalOpen(true);
  };

  const handleAddWorker = () => {
    setIsAddWorkerFormOpen(true);
  };

  const handleSaveWorker = (newWorkerData) => {
    const newWorker = {
      ...newWorkerData,
      id: Date.now().toString()
    };
    setWorkers(prev => [...prev, newWorker]);
  };

  const handleRemoveWorker = (workerId) => {
    setWorkers(prev => prev.filter(worker => worker.id !== workerId));
    // Also remove from schedule
    setSchedule(prev => {
      const updated = { ...prev };
      delete updated[workerId]; 
      return updated;
    });
  };

  const handleSaveWorkerChanges = (updatedWorker) => {
    setWorkers(prev => 
      prev.map(worker => worker.id === updatedWorker.id ? updatedWorker : worker)
    );
  };

  const handleExportClick = () => {
    setIsExportDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Responsive layout */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 p-4 lg:p-6">
        {/* Left Sidebar */}
        <div className="lg:w-80 w-full">
          <LeftSidebar
            viewType={viewType}
            selectedYear={selectedYear}
            selectedWeek={selectedWeek}
            selectedMonth={selectedMonth}
            availableWeeks={filteredWeeks}
            onViewTypeChange={setViewType}
            onYearChange={handleYearChange}
            onWeekChange={setSelectedWeek}
            onMonthChange={handleMonthChange}
            onExportClick={handleExportClick}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {viewType === "weekly" ? (
            <WeeklyView
              selectedYear={selectedYear}
              selectedWeek={selectedWeek}
              workers={workers}
              schedule={schedule}
              onScheduleChange={handleScheduleChange}
            />
          ) : (
            <MonthlyView
              selectedYear={selectedYear}
              selectedMonth={selectedMonth}
              workers={workers}
              schedule={schedule}
              onScheduleChange={handleScheduleChange}
            />
          )}
        </div>

        {/* Right Sidebar */}
        <div className="lg:w-80 w-full">
          <RightSidebar
            workers={workers}
            onWorkerClick={handleWorkerClick}
            onAddWorker={handleAddWorker}
            onRemoveWorker={handleRemoveWorker}
          />
        </div>
      </div>

      {/* Modals */}
      <WorkerModal
        worker={selectedWorker}
        isOpen={isWorkerModalOpen}
        onClose={() => {
          setIsWorkerModalOpen(false);
          setSelectedWorker(null);
        }}
        onSave={handleSaveWorkerChanges}
      />

      <AddWorkerForm
        isOpen={isAddWorkerFormOpen}
        onClose={() => setIsAddWorkerFormOpen(false)}
        onSave={handleSaveWorker}
      />

      <ExportDialog
        isOpen={isExportDialogOpen}
        onClose={() => setIsExportDialogOpen(false)}
        selectedYear={selectedYear}
        workers={workers}
        schedule={schedule}
      />
    </div>
  );
}