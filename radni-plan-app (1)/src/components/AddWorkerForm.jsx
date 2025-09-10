import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { UserPlus, X } from "lucide-react";

export function AddWorkerForm({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    initials: "",
    position: ""
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      
      // Auto-generate initials from name
      if (field === "name" && value) {
        const nameParts = value.trim().split(" ");
        const generatedInitials = nameParts
          .slice(0, 2) // Take first two parts (first name + last name)
          .map(part => part.charAt(0).toUpperCase())
          .join("");
        updated.initials = generatedInitials;
      }
      
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      return;
    }

    const newWorker = {
      name: formData.name.trim(),
      initials: formData.initials.trim() || formData.name.charAt(0).toUpperCase(),
      position: formData.position.trim() || undefined,
      vacationDays: { total: 21, used: 0 },
      freeDays: { total: 5, used: 0 },
      sickDays: 0
    };

    onSave(newWorker);
    
    // Reset form
    setFormData({ name: "", initials: "", position: "" });
    onClose();
  };

  const handleClose = () => {
    setFormData({ name: "", initials: "", position: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-purple-400 to-cyan-400 rounded-xl flex items-center justify-center">
                <UserPlus className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg lg:text-xl font-bold text-gray-800">
                  Dodaj novog radnika
                </h2>
                <p className="text-sm text-gray-600">
                  Unesite informacije o novom radniku
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-700 font-medium">
              Ime i prezime *
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Unesite ime i prezime"
              className="w-full rounded-xl border-gray-200 focus:ring-2 focus:ring-purple-500 h-10 lg:h-12"
              required
            />
          </div>

          {/* Initials Field */}
          <div className="space-y-2">
            <Label htmlFor="initials" className="text-gray-700 font-medium">
              Inicijali
            </Label>
            <Input
              id="initials"
              type="text"
              value={formData.initials}
              onChange={(e) => handleInputChange("initials", e.target.value.toUpperCase())}
              placeholder="Automatski generirano"
              className="w-full rounded-xl border-gray-200 focus:ring-2 focus:ring-purple-500 h-10 lg:h-12"
              maxLength={3}
            />
            <p className="text-xs text-gray-500">
              Inicijali se automatski generišu na osnovu imena
            </p>
          </div>

          {/* Position Field */}
          <div className="space-y-2">
            <Label htmlFor="position" className="text-gray-700 font-medium">
              Pozicija (opciono)
            </Label>
            <Input
              id="position"
              type="text"
              value={formData.position}
              onChange={(e) => handleInputChange("position", e.target.value)}
              placeholder="npr. Developer, Designer, Manager..."
              className="w-full rounded-xl border-gray-200 focus:ring-2 focus:ring-purple-500 h-10 lg:h-12"
            />
          </div>

          {/* Default Values Info */}
          <div className="bg-purple-50 p-4 rounded-xl">
            <h4 className="font-medium text-purple-800 mb-2 text-sm lg:text-base">Početne vrednosti:</h4>
            <ul className="text-xs lg:text-sm text-purple-700 space-y-1">
              <li>• Odmor: 21 dan (0 iskorišćeno)</li>
              <li>• Slobodni dani: 5 dana (0 iskorišćeno)</li>
              <li>• Bolovanja: 0 dana</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1 rounded-xl h-10 lg:h-12 border-gray-200 hover:bg-gray-50"
            >
              Otkaži
            </Button>
            <Button
              type="submit"
              className="flex-1 lumino-gradient lumino-gradient-hover text-white rounded-xl h-10 lg:h-12 border-0 shadow-md"
              disabled={!formData.name.trim()}
            >
              Sačuvaj
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}