import { typeOptions, zoneOptions } from "../../constants/bookingFilters"
import SelectField from "../../Components/SelectField"

// the two drop downs above the list of spaces
const ResourceFilters = ({ type, zone, onTypeChange, onZoneChange }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <SelectField label="Space type" name="resourceType" value={type} onChange={onTypeChange} options={typeOptions} placeholder="All space types" />
      <SelectField label="Library zone" name="zone" value={zone} onChange={onZoneChange} options={zoneOptions} placeholder="All library zones" />
    </div>
  )
}

export default ResourceFilters
