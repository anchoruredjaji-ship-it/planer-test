import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Calendar, Clock, Heart, X } from "lucide-react";

export function WorkerModal({ worker, isOpen, onClose, onSave }) {
  if (!worker) return null;

  const handleSave = () => {
    if (onSave) {
      onSave(worker);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 lg:w-16 lg:h-16">
                <AvatarFallback className="bg-gradient-to-br from-purple-400 to-cyan-400 text-white text-lg lg:text-xl font-bold">
                  {worker.initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-lg lg:text-xl font-bold text-gray-800 mb-1">
                  {worker.name}
                </h2>
                <p className="text-sm text-gray-600">
                  {worker.position ? `${worker.position} - ` : ""}Pregled korišćenja odmora
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 lg:space-y-8">
          {/* Vacation Balance */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Odmor</h3>
                <p className="text-sm text-gray-600">{worker.vacationDays.total} dana ukupno</p>
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-gray-700">Iskorišćeno</span>
                <span className="font-bold text-yellow-700">
                  {worker.vacationDays.used} / {worker.vacationDays.total}
                </span>
              </div>
              <Progress 
                value={(worker.vacationDays.used / worker.vacationDays.total) * 100} 
                className="h-3"
                style={{ 
                  background: '#FEF3C7',
                  '--progress-foreground': '#EAB308'
                }}
              />
              <p className="text-xs text-gray-600 mt-2">
                Preostalo: {worker.vacationDays.total - worker.vacationDays.used} dana
              </p>
            </div>
          </div>

          {/* Free Days Balance */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Slobodni dani</h3>
                <p className="text-sm text-gray-600">{worker.freeDays.total} dana ukupno</p>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-gray-700">Iskorišćeno</span>
                <span className="font-bold text-blue-700">
                  {worker.freeDays.used} / {worker.freeDays.total}
                </span>
              </div>
              <Progress 
                value={(worker.freeDays.used / worker.freeDays.total) * 100} 
                className="h-3"
                style={{ 
                  background: '#DBEAFE',
                  '--progress-foreground': '#3B82F6'
                }}
              />
              <p className="text-xs text-gray-600 mt-2">
                Preostalo: {worker.freeDays.total - worker.freeDays.used} dana
              </p>
            </div>
          </div>

          {/* Sick Leave */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Bolovanje</h3>
                <p className="text-sm text-gray-600">Ukupno dana u ovoj godini</p>
              </div>
            </div>
            <div className="bg-pink-50 p-4 rounded-xl">
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-pink-600 mb-1">
                  {worker.sickDays}
                </div>
                <p className="text-sm text-gray-600">
                  {worker.sickDays === 0 ? "Nema bolovanja" : 
                   worker.sickDays === 1 ? "dan bolovanja" : "dana bolovanja"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 rounded-xl h-10 lg:h-12 border-gray-200 hover:bg-gray-50"
            >
              Zatvori
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1 lumino-gradient lumino-gradient-hover text-white rounded-xl h-10 lg:h-12 border-0 shadow-md"
            >
              Sačuvaj izmene
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}