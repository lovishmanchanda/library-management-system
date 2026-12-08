import { purposeLabels } from "../../constants/labels"
import InputField from "../../Components/InputField"
import SelectField from "../../Components/SelectField"
import Button from "../../Components/Button"

const purposeOptions = Object.keys(purposeLabels).map((key) => {
  return { value: key, label: purposeLabels[key] }
})

// the fields of the request on the right side, and the confirm bar at the bottom. The values live in BookingPage
const BookingForm = ({
  startTime,
  endTime,
  purpose,
  eventDate,
  memberEmails,
  errors,
  loading,
  priority,
  summary,
  onStartTimeChange,
  onEndTimeChange,
  onPurposeChange,
  onEventDateChange,
  onMemberEmailsChange,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <InputField label="Start" name="startTime" type="time" value={startTime} onChange={onStartTimeChange} error={errors.startTime} />
          <InputField label="End" name="endTime" type="time" value={endTime} onChange={onEndTimeChange} error={errors.endTime} />
        </div>
        <SelectField label="Purpose" name="purpose" value={purpose} onChange={onPurposeChange} options={purposeOptions} />
        {purpose !== "general_study" && (
          <InputField
            label="Event date (exam or interview)"
            name="eventDate"
            type="date"
            value={eventDate}
            onChange={onEventDateChange}
            error={errors.eventDate}
          />
        )}
        <InputField
          label="Group members' emails (optional)"
          name="memberEmails"
          value={memberEmails}
          onChange={onMemberEmailsChange}
          placeholder="friend1@university.edu, friend2@university.edu"
          error={errors.seats}
        />
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold">Confirm reservation</span>
          {priority !== null && <span className="font-mono text-xs text-muted">Priority: {priority} pts</span>}
        </div>
        <Button type="submit" loading={loading} className="mt-3 w-full justify-between! px-6! py-3!">
          <span className="font-mono text-xs">{summary}</span>
          <span>{loading ? "Sending..." : "Reserve →"}</span>
        </Button>
      </div>
    </form>
  )
}

export default BookingForm
