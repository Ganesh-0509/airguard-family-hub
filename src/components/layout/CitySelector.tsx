/**
 * Metro City Selector Component
 * @module components/layout/CitySelector
 */

import { Button } from "@/components/ui/Button";
import { METRO_PRESETS } from "@/config/constants";

interface CitySelectorProps {
  selectedCityId: string;
  onSelectCity: (city: (typeof METRO_PRESETS)[number]) => void;
  disabled?: boolean;
}

export function CitySelector({
  selectedCityId,
  onSelectCity,
  disabled,
}: CitySelectorProps) {
  return (
    <div className="mb-8">
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Select Metro City
      </label>
      <div className="flex flex-wrap gap-2">
        {METRO_PRESETS.map((preset) => (
          <Button
            key={preset.id}
            variant={selectedCityId === preset.id ? "primary" : "outline"}
            size="sm"
            onClick={() => onSelectCity(preset)}
            disabled={disabled}
          >
            {preset.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
