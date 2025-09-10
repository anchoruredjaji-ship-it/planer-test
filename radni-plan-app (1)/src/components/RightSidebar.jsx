import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Plus, Trash2, User } from "lucide-react";

export function RightSidebar({ workers, onWorkerClick, onAddWorker, onRemoveWorker }) {
  return (
    <Card className="w-full p-4 lg:p-6 bg-white shadow-lg rounded-2xl border-0">
      <div className="space-y-4 lg:space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 lg:w-5 lg:h-5 text-purple-600" />
            <h3 className="text-sm lg:text-base font-semibold text-gray-800">Radnici</h3>
          </div>
          <span className="text-xs lg:text-sm text-gray-500">{workers.length} total</span>
        </div>

        {/* Add Worker Button */}
        <Button 
          onClick={onAddWorker}
          className="w-full lumino-gradient lumino-gradient-hover text-white rounded-xl shadow-md border-0 h-10 lg:h-12 text-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Dodaj radnika
        </Button>

        {/* Workers List */}
        <div className="space-y-3 max-h-[calc(100vh-200px)] lg:max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
          {workers.map(worker => (
            <Card 
              key={worker.id}
              className="p-3 lg:p-4 hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 rounded-xl"
              onClick={() => onWorkerClick(worker)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2 lg:gap-3 flex-1 min-w-0">
                  <Avatar className="w-8 h-8 lg:w-10 lg:h-10 flex-shrink-0">
                    <AvatarFallback className="bg-gradient-to-br from-purple-400 to-cyan-400 text-white text-xs lg:text-sm font-semibold">
                      {worker.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm lg:text-base font-medium text-gray-800 truncate">{worker.name}</p>
                    {worker.position && (
                      <p className="text-xs lg:text-sm text-gray-500 truncate">{worker.position}</p>
                    )}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 lg:p-2 rounded-lg flex-shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveWorker(worker.id);
                  }}
                >
                  <Trash2 className="w-3 h-3 lg:w-4 lg:h-4" />
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="mt-3 lg:mt-4 space-y-2 lg:space-y-3">
                {/* Vacation Days */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs lg:text-sm text-gray-600">Odmor</span>
                    <span className="text-xs lg:text-sm font-medium text-gray-700">
                      {worker.vacationDays.used}/{worker.vacationDays.total}
                    </span>
                  </div>
                  <Progress 
                    value={(worker.vacationDays.used / worker.vacationDays.total) * 100} 
                    className="h-1.5 lg:h-2"
                    style={{ 
                      background: '#FEF3C7',
                      '--progress-foreground': '#EAB308'
                    }}
                  />
                </div>

                {/* Free Days */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs lg:text-sm text-gray-600">Slobodni dani</span>
                    <span className="text-xs lg:text-sm font-medium text-gray-700">
                      {worker.freeDays.used}/{worker.freeDays.total}
                    </span>
                  </div>
                  <Progress 
                    value={(worker.freeDays.used / worker.freeDays.total) * 100} 
                    className="h-1.5 lg:h-2"
                    style={{ 
                      background: '#DCFCE7',
                      '--progress-foreground': '#22C55E'
                    }}
                  />
                </div>

                {/* Sick Days */}
                {worker.sickDays > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs lg:text-sm text-gray-600">Bolovanja</span>
                    <span className="text-xs lg:text-sm font-medium text-pink-600 bg-pink-50 px-2 py-1 rounded-lg">
                      {worker.sickDays} dana
                    </span>
                  </div>
                )}
              </div>
            </Card>
          ))}
          
          {workers.length === 0 && (
            <div className="text-center py-6 lg:py-8 text-gray-500">
              <User className="w-10 h-10 lg:w-12 lg:h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm lg:text-base">Nema dodatih radnika</p>
              <p className="text-xs lg:text-sm">Kliknite na "Dodaj radnika" za početak</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}