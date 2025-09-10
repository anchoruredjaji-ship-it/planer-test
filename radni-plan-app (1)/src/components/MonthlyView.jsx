import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { getWeekDays, getYearWeeks } from "../utils/dateUtils";

function getMonthWeeks(year, monthName) {
  const monthNames = [
    "Januar", "Februar", "Mart", "April", "Maj", "Jun",
    "Jul", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"
  ];
  
  const monthNumber = monthNames.indexOf(monthName);
  if (monthNumber === -1) return [];
  
  const allWeeks = getYearWeeks(year);
  const weeks = [];
  const firstDay = new Date(year, monthNumber, 1);
  const lastDay = new Date(year, monthNumber + 1, 0);
  
  // Find weeks that overlap with this month
  allWeeks.forEach(weekInfo => {
    const weekDays = getWeekDays(year, weekInfo.weekNumber);
    const weekStart = weekDays[0]; // Monday
    const weekEnd = weekDays[6]; // Sunday
    
    if (weekStart <= lastDay && weekEnd >= firstDay) {
      weeks.push({
        weekNumber: weekInfo.weekNumber,
        days: weekDays.filter(day => day.getMonth() === monthNumber)
      });
    }
  });
  
  return weeks;
}

export function MonthlyView({
  selectedYear,
  selectedMonth,
  workers,
  schedule,
  onScheduleChange
}) {
  if (selectedMonth === "Svi meseci") {
    return (
      <Card className="flex-1 p-6 lg:p-8 bg-white shadow-lg rounded-2xl border-0">
        <div className="flex items-center justify-center h-96">
          <div className="text-center text-gray-500">
            <h3 className="text-lg font-medium mb-2">Izaberite specifičan mesec</h3>
            <p>Za mesečni prikaz potrebno je da izaberete određeni mesec iz filtera.</p>
          </div>
        </div>
      </Card>
    );
  }

  const weeks = getMonthWeeks(selectedYear, selectedMonth);
  
  // Get all unique days in the month
  const allDays = [];
  weeks.forEach(week => {
    allDays.push(...week.days);
  });
  
  const uniqueDays = Array.from(new Set(allDays.map(d => d.getTime())))
    .map(time => new Date(time))
    .sort((a, b) => a.getTime() - b.getTime());

  const statusColors = {
    work: "bg-green-500",
    vacation: "bg-yellow-500", 
    sick: "bg-pink-500",
    "non-working": "bg-gray-500",
    "free-day": "bg-blue-500"
  };

  const statusLabels = {
    work: "Radni dan",
    vacation: "Odmor",
    sick: "Bolovanje", 
    "non-working": "Neradan dan",
    "free-day": "Slobodan dan"
  };

  return (
    <Card className="flex-1 p-4 lg:p-6 bg-white shadow-lg rounded-2xl border-0">
      <div className="space-y-4 lg:space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-xl lg:text-2xl font-semibold text-gray-800">
            Mesečni pregled - {selectedMonth} {selectedYear}
          </h2>
          <p className="text-sm lg:text-base text-gray-600 mt-1">Kalendarski prikaz radnog vremena po danima</p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-2 lg:gap-4 p-3 lg:p-4 bg-gray-50 rounded-xl">
          {Object.entries(statusLabels).map(([status, label]) => (
            <div key={status} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${statusColors[status]}`}></div>
              <span className="text-xs lg:text-sm text-gray-700">{label}</span>
            </div>
          ))}
        </div>

        {/* Mobile View */}
        <div className="lg:hidden">
          {workers.map(worker => (
            <Card key={worker.id} className="p-4 mb-4 bg-gray-50">
              <h3 className="font-medium text-gray-800 mb-3">{worker.name}</h3>
              <div className="grid grid-cols-2 gap-2">
                {uniqueDays.map(day => {
                  const dayWeek = weeks.find(week => 
                    week.days.some(d => 
                      d.getDate() === day.getDate() && 
                      d.getMonth() === day.getMonth() && 
                      d.getFullYear() === day.getFullYear()
                    )
                  );

                  if (!dayWeek) return null;

                  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
                  const dayKey = dayNames[day.getDay()];
                  const dateKey = `${selectedYear}-W${dayWeek.weekNumber}-${dayKey}`;
                  const currentSchedule = schedule[worker.id]?.[dateKey] || { status: "work" };
                  const isWorkDay = currentSchedule.status === "work";

                  return (
                    <div key={day.getTime()} className="p-2 bg-white border border-gray-200 rounded-lg space-y-2">
                      <div className="text-xs font-medium text-gray-600">
                        {day.getDate()}.{day.getMonth() + 1}
                      </div>
                      
                      <Select
                        value={currentSchedule.status}
                        onValueChange={(value) => 
                          onScheduleChange(worker.id, dateKey, { status: value })
                        }
                      >
                        <SelectTrigger className="w-full h-8 text-xs">
                          <div className="flex items-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${statusColors[currentSchedule.status]}`}></div>
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(statusLabels).map(([status, label]) => (
                            <SelectItem key={status} value={status}>
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${statusColors[status]}`}></div>
                                <span className="text-xs">{label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {isWorkDay && (
                        <div className="space-y-1">
                          <Input
                            type="time"
                            value={currentSchedule.startTime || "07:00"}
                            onChange={(e) => onScheduleChange(worker.id, dateKey, { startTime: e.target.value })}
                            className="h-6 text-xs border-gray-300"
                            min="06:00"
                            max="10:00"
                          />
                          <Input
                            type="time"
                            value={currentSchedule.endTime || "15:00"}
                            onChange={(e) => onScheduleChange(worker.id, dateKey, { endTime: e.target.value })}
                            className="h-6 text-xs border-gray-300"
                            min="14:00"
                            max="20:00"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

        {/* Desktop Grid View */}
        <div className="hidden lg:block overflow-x-auto">
          <div className="min-w-max">
            {/* Days Header */}
            <div className="grid gap-2 mb-4" style={{ gridTemplateColumns: `200px repeat(${uniqueDays.length}, minmax(140px, 1fr))` }}>
              <div className="font-medium text-gray-700 p-2 bg-gray-100 rounded-lg">Radnik</div>
              {uniqueDays.map(day => (
                <div key={day.getTime()} className="text-center p-2 lumino-gradient text-white rounded-lg">
                  <div className="font-medium">{day.getDate()}</div>
                  <div className="text-xs opacity-90">
                    {['Ned', 'Pon', 'Uto', 'Sre', 'Čet', 'Pet', 'Sub'][day.getDay()]}
                  </div>
                </div>
              ))}
            </div>

            {/* Worker Rows */}
            {workers.map(worker => (
              <div key={worker.id} className="grid gap-2 mb-3" style={{ gridTemplateColumns: `200px repeat(${uniqueDays.length}, minmax(140px, 1fr))` }}>
                {/* Worker Info */}
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="font-medium text-gray-800 text-sm">{worker.name}</div>
                  <div className="text-xs text-gray-600">{worker.position}</div>
                </div>

                {/* Days */}
                {uniqueDays.map(day => {
                  const dayWeek = weeks.find(week => 
                    week.days.some(d => 
                      d.getDate() === day.getDate() && 
                      d.getMonth() === day.getMonth() && 
                      d.getFullYear() === day.getFullYear()
                    )
                  );

                  if (!dayWeek) {
                    return (
                      <div key={day.getTime()} className="p-2 bg-gray-100 border border-gray-200 rounded-lg">
                        <div className="text-xs text-gray-400 text-center">Nema podataka</div>
                      </div>
                    );
                  }

                  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
                  const dayKey = dayNames[day.getDay()];
                  const dateKey = `${selectedYear}-W${dayWeek.weekNumber}-${dayKey}`;
                  const currentSchedule = schedule[worker.id]?.[dateKey] || { status: "work" };
                  const isWorkDay = currentSchedule.status === "work";

                  return (
                    <div key={day.getTime()} className="p-2 bg-white border border-gray-200 rounded-lg space-y-2 min-h-[100px]">
                      {/* Status Selector */}
                      <Select
                        value={currentSchedule.status}
                        onValueChange={(value) => 
                          onScheduleChange(worker.id, dateKey, { status: value })
                        }
                      >
                        <SelectTrigger className="w-full h-7 text-xs">
                          <div className="flex items-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${statusColors[currentSchedule.status]}`}></div>
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(statusLabels).map(([status, label]) => (
                            <SelectItem key={status} value={status}>
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${statusColors[status]}`}></div>
                                <span className="text-xs">{label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {/* Time Inputs - Only show for work days */}
                      {isWorkDay && (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <span className="text-xs text-gray-500 w-5">Od:</span>
                            <Input
                              type="time"
                              value={currentSchedule.startTime || "07:00"}
                              onChange={(e) => onScheduleChange(worker.id, dateKey, { startTime: e.target.value })}
                              className="flex-1 h-6 text-xs rounded border border-gray-300 focus:border-purple-500 transition-colors"
                              min="06:00"
                              max="10:00"
                            />
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-xs text-gray-500 w-5">Do:</span>
                            <Input
                              type="time"
                              value={currentSchedule.endTime || "15:00"}
                              onChange={(e) => onScheduleChange(worker.id, dateKey, { endTime: e.target.value })}
                              className="flex-1 h-6 text-xs rounded border border-gray-300 focus:border-purple-500 transition-colors"
                              min="14:00"
                              max="20:00"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {workers.map(worker => {
            // Calculate stats for this month
            let workDays = 0;
            let totalMinutes = 0;
            
            uniqueDays.forEach(day => {
              const dayWeek = weeks.find(week => 
                week.days.some(d => 
                  d.getDate() === day.getDate() && 
                  d.getMonth() === day.getMonth() && 
                  d.getFullYear() === day.getFullYear()
                )
              );
              
              if (dayWeek) {
                const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
                const dayKey = dayNames[day.getDay()];
                const dateKey = `${selectedYear}-W${dayWeek.weekNumber}-${dayKey}`;
                const dayData = schedule[worker.id]?.[dateKey];
                
                if (dayData?.status === 'work') {
                  workDays++;
                  const startTime = dayData.startTime || '07:00';
                  const endTime = dayData.endTime || '15:00';
                  const start = new Date(`2000-01-01T${startTime}`);
                  const end = new Date(`2000-01-01T${endTime}`);
                  const diffMs = end.getTime() - start.getTime();
                  if (diffMs > 0) {
                    totalMinutes += diffMs / (1000 * 60);
                  }
                }
              }
            });
            
            const totalHours = Math.floor(totalMinutes / 60);
            const remainingMinutes = Math.floor(totalMinutes % 60);
            
            return (
              <Card key={worker.id} className="p-4 bg-gradient-to-br from-purple-50 to-cyan-50 border border-purple-200">
                <h4 className="font-medium text-gray-800 mb-2 text-sm lg:text-base">{worker.name}</h4>
                <div className="space-y-1 text-xs lg:text-sm text-gray-600">
                  <div>Radnih dana: <span className="font-medium">{workDays}</span></div>
                  <div>Ukupno sati: <span className="font-medium">{totalHours}h {remainingMinutes}m</span></div>
                  <div>Odmor: <span className="font-medium">{worker.vacationDays.used}/{worker.vacationDays.total}</span></div>
                  <div>Slobodni dani: <span className="font-medium">{worker.freeDays.used}/{worker.freeDays.total}</span></div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </Card>
  );
}