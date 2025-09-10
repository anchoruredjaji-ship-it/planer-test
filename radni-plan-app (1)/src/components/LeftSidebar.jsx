import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Calendar, Filter, Download, CalendarDays, Grid3X3 } from "lucide-react";
import { getMonthNames } from "../utils/dateUtils";

export function LeftSidebar({ 
  viewType,
  selectedYear, 
  selectedWeek, 
  selectedMonth, 
  availableWeeks,
  onViewTypeChange,
  onYearChange, 
  onWeekChange, 
  onMonthChange,
  onExportClick
}) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);
  const months = getMonthNames();

  return (
    <Card className="w-full p-4 lg:p-6 bg-white shadow-lg rounded-2xl border-0">
      <div className="space-y-4 lg:space-y-6">
        {/* View Type Selector */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Tip prikaza</label>
          <div className="flex rounded-xl border border-gray-200 p-1 bg-gray-50">
            <Button
              variant={viewType === "weekly" ? "default" : "ghost"}
              size="sm"
              className={`flex-1 rounded-lg h-9 text-xs lg:text-sm ${
                viewType === "weekly" 
                  ? "lumino-gradient text-white shadow-sm" 
                  : "text-gray-600 hover:text-gray-800 hover:bg-white"
              }`}
              onClick={() => onViewTypeChange("weekly")}
            >
              <CalendarDays className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2" />
              Nedeljni
            </Button>
            <Button
              variant={viewType === "monthly" ? "default" : "ghost"}
              size="sm"
              className={`flex-1 rounded-lg h-9 text-xs lg:text-sm ${
                viewType === "monthly" 
                  ? "lumino-gradient text-white shadow-sm" 
                  : "text-gray-600 hover:text-gray-800 hover:bg-white"
              }`}
              onClick={() => onViewTypeChange("monthly")}
            >
              <Grid3X3 className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2" />
              Mesečni
            </Button>
          </div>
        </div>

        {/* Year Selector */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-purple-600" />
            <label className="text-sm font-medium text-gray-700">Godina</label>
          </div>
          <Select value={selectedYear.toString()} onValueChange={(value) => onYearChange(parseInt(value))}>
            <SelectTrigger className="w-full rounded-xl border-gray-200 focus:ring-2 focus:ring-purple-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {years.map(year => (
                <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Month Filter */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-purple-600" />
            <label className="text-sm font-medium text-gray-700">Filter po mesecu</label>
          </div>
          <Select value={selectedMonth} onValueChange={onMonthChange}>
            <SelectTrigger className="w-full rounded-xl border-gray-200 focus:ring-2 focus:ring-purple-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {months.map(month => (
                <SelectItem key={month} value={month}>{month}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Week Selector - Only show for weekly view */}
        {viewType === "weekly" && (
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">
              Nedelje {selectedMonth !== "Svi meseci" && `(${selectedMonth})`}
            </label>
            <div className="max-h-60 lg:max-h-96 overflow-y-auto space-y-1 pr-2">
              {availableWeeks.length === 0 ? (
                <div className="text-center py-4 text-gray-500">
                  <p className="text-sm">Nema nedeljnih perioda</p>
                  <p className="text-xs">za izabrani mesec</p>
                </div>
              ) : (
                availableWeeks.map(weekInfo => (
                  <Button
                    key={weekInfo.weekNumber}
                    variant={weekInfo.weekNumber === selectedWeek ? "default" : "ghost"}
                    className={`w-full justify-between rounded-xl p-2 lg:p-3 h-auto text-xs lg:text-sm ${
                      weekInfo.weekNumber === selectedWeek 
                        ? "lumino-gradient text-white shadow-md" 
                        : "hover:bg-purple-50 text-gray-600"
                    }`}
                    onClick={() => onWeekChange(weekInfo.weekNumber)}
                  >
                    <span>Nedelja {weekInfo.weekNumber}</span>
                    <span className="text-xs opacity-80">
                      {weekInfo.dateRange}
                    </span>
                  </Button>
                ))
              )}
            </div>
          </div>
        )}

        {/* Export Button */}
        <div className="space-y-3">
          <Button
            onClick={onExportClick}
            className="w-full rounded-xl lumino-gradient text-white shadow-md hover:shadow-lg transition-all duration-200 text-sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Export mesečni pregled
          </Button>
        </div>
      </div>
    </Card>
  );
}