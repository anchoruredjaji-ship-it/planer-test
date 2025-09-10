import { Card } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { getWeekDays, getWeekDayNames, formatDate } from "../utils/dateUtils";

const statusOptions = [
  { value: "work", label: "Radni dan", class: "status-work" },
  { value: "vacation", label: "Odmor", class: "status-vacation" },
  { value: "sick", label: "Bolovanje", class: "status-sick" },
  { value: "non-working", label: "Neradan dan", class: "status-non-working" },
  { value: "free-day", label: "Slobodan dan", class: "status-free-day" }
];

export function WeeklyView({ selectedYear, selectedWeek, workers, schedule, onScheduleChange }) {
  const days = getWeekDayNames();
  const weekDates = getWeekDays(selectedYear, selectedWeek);

  const getStatusClass = (status) => {
    const option = statusOptions.find(opt => opt.value === status);
    return option?.class || "status-work";
  };

  const getStatusLabel = (status) => {
    const option = statusOptions.find(opt => opt.value === status);
    return option?.label || "Radni dan";
  };

  return (
    <div className="flex-1 p-4 lg:p-6">
      <Card className="bg-white shadow-lg rounded-2xl border-0 p-4 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-xl lg:text-2xl font-bold text-gray-800 mb-2">
            Nedelja {selectedWeek}, {selectedYear}
          </h1>
          <p className="text-sm lg:text-base text-gray-600">
            Planiranje radnog vremena za {workers.length} radnika
          </p>
        </div>

        {/* Mobile: Stack view, Desktop: Grid view */}
        <div className="hidden lg:block">
          {/* Desktop Grid View */}
          {/* Days Grid Header */}
          <div className="grid grid-cols-8 gap-4 mb-6">
            <div className="text-sm font-medium text-gray-700 p-3">Radnik</div>
            {days.map((day, index) => {
              const date = weekDates[index];
              return (
                <div key={day.key} className="text-center">
                  <div className="font-medium text-gray-700 mb-1">{day.short}</div>
                  <div className="text-sm text-gray-500">
                    {date.getDate()}.{date.getMonth() + 1}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Workers and Schedule Grid */}
          <div className="space-y-3">
            {workers.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg mb-2">Nema dodatih radnika</p>
                <p>Dodajte radnike u desnom panelu da biste počeli sa planiranjem</p>
              </div>
            ) : (
              workers.map(worker => (
                <div key={worker.id} className="grid grid-cols-8 gap-4 items-center">
                  {/* Worker Info */}
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="font-medium text-gray-800 truncate">{worker.name}</div>
                    <div className="text-sm text-gray-500 truncate">{worker.position || 'Radnik'}</div>
                  </div>

                  {/* Days */}
                  {days.map((day, dayIndex) => {
                    const date = weekDates[dayIndex];
                    const dateKey = `${selectedYear}-W${selectedWeek}-${day.key}`;
                    const currentSchedule = schedule[worker.id]?.[dateKey] || { status: "work" };
                    const isWorkDay = currentSchedule.status === "work";
                    
                    return (
                      <div key={day.key} className="space-y-2">
                        {/* Status Selector */}
                        <Select
                          value={currentSchedule.status}
                          onValueChange={(value) => onScheduleChange(worker.id, dateKey, { status: value })}
                        >
                          <SelectTrigger 
                            className={`w-full h-12 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${getStatusClass(currentSchedule.status)}`}
                          >
                            <SelectValue>
                              <div className="text-center">
                                <div className="font-medium text-xs">
                                  {getStatusLabel(currentSchedule.status)}
                                </div>
                              </div>
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            {statusOptions.map(option => (
                              <SelectItem 
                                key={option.value} 
                                value={option.value}
                                className="flex items-center"
                              >
                                <div className={`w-3 h-3 rounded-full mr-2 ${option.class.replace('status-', 'bg-')}`} />
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        {/* Time Inputs - Only show for work days */}
                        {isWorkDay && (
                          <div className="space-y-1 mt-1">
                            <div className="flex items-center gap-1">
                              <span className="text-xs text-gray-500 w-5">Od:</span>
                              <Input
                                type="time"
                                value={currentSchedule.startTime || "07:00"}
                                onChange={(e) => onScheduleChange(worker.id, dateKey, { startTime: e.target.value })}
                                className="flex-1 h-7 text-xs rounded-lg border border-gray-300 focus:border-purple-500 transition-colors"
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
                                className="flex-1 h-7 text-xs rounded-lg border border-gray-300 focus:border-purple-500 transition-colors"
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
              ))
            )}
          </div>
        </div>

        {/* Mobile Stack View */}
        <div className="lg:hidden space-y-4">
          {workers.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p className="text-base mb-2">Nema dodatih radnika</p>
              <p className="text-sm">Dodajte radnike da biste počeli sa planiranjem</p>
            </div>
          ) : (
            workers.map(worker => (
              <Card key={worker.id} className="p-4 bg-gray-50">
                <h3 className="font-medium text-gray-800 mb-1">{worker.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{worker.position || 'Radnik'}</p>
                
                <div className="grid grid-cols-2 gap-3">
                  {days.map((day, dayIndex) => {
                    const date = weekDates[dayIndex];
                    const dateKey = `${selectedYear}-W${selectedWeek}-${day.key}`;
                    const currentSchedule = schedule[worker.id]?.[dateKey] || { status: "work" };
                    const isWorkDay = currentSchedule.status === "work";
                    
                    return (
                      <div key={day.key} className="space-y-2">
                        <div className="text-xs text-gray-600 font-medium">
                          {day.short} {date.getDate()}.{date.getMonth() + 1}
                        </div>
                        
                        {/* Status Selector */}
                        <Select
                          value={currentSchedule.status}
                          onValueChange={(value) => onScheduleChange(worker.id, dateKey, { status: value })}
                        >
                          <SelectTrigger 
                            className={`w-full h-10 rounded-lg border-2 text-xs ${getStatusClass(currentSchedule.status)}`}
                          >
                            <SelectValue>
                              {getStatusLabel(currentSchedule.status)}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            {statusOptions.map(option => (
                              <SelectItem 
                                key={option.value} 
                                value={option.value}
                                className="text-xs"
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        {/* Time Inputs - Only show for work days */}
                        {isWorkDay && (
                          <div className="space-y-1">
                            <Input
                              type="time"
                              value={currentSchedule.startTime || "07:00"}
                              onChange={(e) => onScheduleChange(worker.id, dateKey, { startTime: e.target.value })}
                              className="h-8 text-xs border-gray-300"
                              min="06:00"
                              max="10:00"
                            />
                            <Input
                              type="time"
                              value={currentSchedule.endTime || "15:00"}
                              onChange={(e) => onScheduleChange(worker.id, dateKey, { endTime: e.target.value })}
                              className="h-8 text-xs border-gray-300"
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
            ))
          )}
        </div>

        {/* Legend */}
        <div className="mt-6 lg:mt-8 flex justify-center">
          <div className="flex flex-wrap gap-3 lg:gap-6 p-3 lg:p-4 bg-gray-50 rounded-xl">
            {statusOptions.map(option => (
              <div key={option.value} className="flex items-center gap-2">
                <div className={`w-3 h-3 lg:w-4 lg:h-4 rounded ${option.class}`} />
                <span className="text-xs lg:text-sm text-gray-600">{option.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}