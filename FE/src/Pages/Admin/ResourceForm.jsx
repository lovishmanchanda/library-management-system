import { useContext, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { ToastContext } from "../../Context/ToastContext"
import { resourceTypes } from "../../constants/labels"
import Card from "../../Components/Card"
import InputField from "../../Components/InputField"
import SelectField from "../../Components/SelectField"
import Button from "../../Components/Button"
import SeatMapEditor from "./SeatMapEditor"

// the seats of a room as an object like { "0,0": true } (the form works with this)
const makeSeatObject = (seats) => {
  const result = {}
  seats.forEach((seat) => {
    result[seat.row + "," + seat.col] = true
  })
  return result
}

// editing is the room that is changed (with its seat map), or null for a new room
const ResourceForm = ({ editing, onSaved, onCancel }) => {
  const { showToast } = useContext(ToastContext)
  const layout = editing && editing.layout ? editing.layout : null

  const [label, setLabel] = useState(editing ? editing.label : "")
  const [type, setType] = useState(editing ? editing.type : "study room")
  const [zone, setZone] = useState(editing ? editing.zone || "" : "")
  const [capacity, setCapacity] = useState(editing ? String(editing.capacity) : "1")
  const [active, setActive] = useState(editing ? editing.active !== false : true)
  const [rows, setRows] = useState(layout ? String(layout.rows) : "5")
  const [cols, setCols] = useState(layout ? String(layout.cols) : "8")
  const [seats, setSeats] = useState(layout ? makeSeatObject(layout.seats) : null)
  const [removeMap, setRemoveMap] = useState(false)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  // "Draw seat map": a new map starts with every square a seat. On an old map, the squares outside the new size are dropped
  const handleDrawMap = () => {
    const rowCount = Number(rows)
    const colCount = Number(cols)
    if (!Number.isInteger(rowCount) || rowCount < 1 || rowCount > 20 || !Number.isInteger(colCount) || colCount < 1 || colCount > 30) {
      showToast("Rows: 1 to 20. Columns: 1 to 30.", "error")
      return
    }
    const newSeats = {}
    for (let row = 0; row < rowCount; row++) {
      for (let col = 0; col < colCount; col++) {
        const key = row + "," + col
        if (seats === null || seats[key]) {
          newSeats[key] = true
        }
      }
    }
    setSeats(newSeats)
    setRemoveMap(false)
  }

  // the admin clicked a square: add the seat, or take it away
  const handleToggleSeat = (row, col) => {
    const key = row + "," + col
    const newSeats = { ...seats }
    if (newSeats[key]) {
      delete newSeats[key]
    } else {
      newSeats[key] = true
    }
    setSeats(newSeats)
  }

  const handleFillAll = () => {
    const newSeats = {}
    for (let row = 0; row < Number(rows); row++) {
      for (let col = 0; col < Number(cols); col++) {
        newSeats[row + "," + col] = true
      }
    }
    setSeats(newSeats)
  }

  // "Remove seat map": the room goes back to a plain capacity
  const handleRemoveMap = () => {
    setSeats(null)
    setRemoveMap(true)
  }

  // the seat map part of the data we send. undefined = nothing changes, null = remove the map
  const getLayoutToSend = () => {
    if (seats !== null) {
      const cells = Object.keys(seats).map((key) => {
        const parts = key.split(",")
        return { row: Number(parts[0]), col: Number(parts[1]) }
      })
      return { rows: Number(rows), cols: Number(cols), cells }
    }
    if (removeMap) {
      return null
    }
    return undefined
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = {}
    if (label.trim() === "") {
      newErrors.label = "Label is required"
    }
    if (zone.trim() === "") {
      newErrors.zone = "Zone is required"
    }
    if (seats === null && (!Number.isInteger(Number(capacity)) || Number(capacity) < 1)) {
      newErrors.capacity = "Capacity must be a whole number, 1 or more"
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }
    if (seats !== null && Object.keys(seats).length === 0) {
      showToast("Draw at least one seat, or remove the seat map", "error")
      return
    }

    const data = {
      label: label.trim(),
      type,
      zone: zone.trim(),
      capacity: seats === null ? Number(capacity) : Object.keys(seats).length,
      active,
    }
    const layoutToSend = getLayoutToSend()
    // a new room only gets a map if one was drawn. An edited room can also lose its map
    if (layoutToSend) {
      data.layout = layoutToSend
    } else if (editing && layoutToSend === null) {
      data.layout = null
    }

    setSaving(true)
    try {
      if (editing) {
        await api.patch("/resources/" + editing.id, data)
      } else {
        await api.post("/resources", data)
      }
      showToast("Resource saved", "success")
      onSaved()
    } catch (error) {
      // for example: the room has upcoming bookings, so its seat map cannot change
      showToast(getErrorMessage(error), "error")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <h3 className="text-lg font-bold">{editing ? "Edit resource" : "Add resource"}</h3>
      <form onSubmit={handleSubmit} noValidate className="mt-4">
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InputField label="Label" name="resourceLabel" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Study Room B2" error={errors.label} />
          <SelectField label="Type" name="resourceType" value={type} onChange={(e) => setType(e.target.value)} options={resourceTypes} />
          <InputField label="Zone" name="resourceZone" value={zone} onChange={(e) => setZone(e.target.value)} placeholder="e.g. Silent Zone" error={errors.zone} />
          {seats === null ? (
            <InputField label="Capacity" name="resourceCapacity" type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} error={errors.capacity} />
          ) : (
            <p className="text-sm sm:pt-6">
              <strong>Capacity: {Object.keys(seats).length}</strong> (the number of seats)
            </p>
          )}
          <InputField label="Rows (1 to 20)" name="resourceRows" type="number" value={rows} onChange={(e) => setRows(e.target.value)} />
          <InputField label="Columns (1 to 30)" name="resourceCols" type="number" value={cols} onChange={(e) => setCols(e.target.value)} />
        </div>

        <label className="mt-4 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} className="h-4 w-4 accent-brand" />
          Active (students can book it)
        </label>

        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="outline" onClick={handleDrawMap}>
            Draw seat map
          </Button>
          <Button type="submit" loading={saving}>
            {saving ? "Saving..." : editing ? "Save changes" : "Add resource"}
          </Button>
          {editing && (
            <Button variant="soft" onClick={onCancel}>
              Cancel edit
            </Button>
          )}
        </div>

        {seats !== null && (
          <SeatMapEditor
            rows={Number(rows)}
            cols={Number(cols)}
            seats={seats}
            onToggle={handleToggleSeat}
            onFill={handleFillAll}
            onClear={() => setSeats({})}
            onRemove={handleRemoveMap}
          />
        )}
      </form>
    </Card>
  )
}

export default ResourceForm
