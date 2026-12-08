import { statusLabels } from "../../constants/labels"
import InputField from "../../Components/InputField"
import SelectField from "../../Components/SelectField"
import Button from "../../Components/Button"

const statusOptions = Object.keys(statusLabels).map((key) => {
  return { value: key, label: statusLabels[key] }
})

// the filters above the table of reservations
const ReservationFilters = ({ status, date, userId, resourceId, users, resources, onChange, onClear }) => {
  const userOptions = users.map((user) => {
    return { value: user.id, label: user.name }
  })
  const resourceOptions = resources.map((resource) => {
    return { value: resource.id, label: resource.label }
  })

  return (
    <div className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <SelectField label="Status" name="status" value={status} onChange={onChange} options={statusOptions} placeholder="All" />
      <InputField label="Date" name="date" type="date" value={date} onChange={onChange} />
      <SelectField label="User" name="userId" value={userId} onChange={onChange} options={userOptions} placeholder="All users" />
      <SelectField label="Resource" name="resourceId" value={resourceId} onChange={onChange} options={resourceOptions} placeholder="All resources" />
      <div>
        <Button variant="outline" onClick={onClear}>
          Clear filters
        </Button>
      </div>
    </div>
  )
}

export default ReservationFilters
